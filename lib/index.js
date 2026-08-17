/**
 * EVA Unit-01 desktop pet, node half.
 *
 * Historically this surface was an empty apply: the pet is a browser-only plugin
 * and every sound was synthesized in the page. T20 adds one host capability the
 * browser cannot have on its own - reading real audio files off disk - so the pet
 * can use ACTUAL Unit-01 sound effects and music for task start, click and task
 * completion, with the synthesizer as the fallback whenever a file is absent.
 *
 * The route is deliberately dumb and read-only:
 *   GET /eva01-audio/manifest      -> { dir, writable, files: [{ name, bytes, type }] }
 *   GET /eva01-audio/file/<name>   -> the bytes of one file in that directory
 *
 * Drop-in directory: %USERPROFILE%/.dsh/eva01-audio (override with EVA01_AUDIO_DIR).
 * No upload route on purpose: the user places files with the file manager they
 * already have, and nothing this plugin serves can be written from the page.
 */
import { createReadStream, existsSync, mkdirSync, readdirSync, statSync } from 'node:fs'
import { extname, join, resolve } from 'node:path'
import { homedir } from 'node:os'

/** Audio container types the browser half can decode through decodeAudioData. */
const CONTENT_TYPES = {
  '.mp3': 'audio/mpeg',
  '.ogg': 'audio/ogg',
  '.oga': 'audio/ogg',
  '.opus': 'audio/ogg',
  '.wav': 'audio/wav',
  '.m4a': 'audio/mp4',
  '.aac': 'audio/aac',
  '.flac': 'audio/flac',
  '.webm': 'audio/webm',
}

/** Hard ceiling per file: a desktop pet has no business streaming an album. */
const MAX_FILE_BYTES = 24 * 1024 * 1024

/** The drop-in directory; created on first read so the user has somewhere to put files. */
export function audioDir() {
  const override = process.env.EVA01_AUDIO_DIR
  if (typeof override === 'string' && override.length > 0) return resolve(override)
  return join(homedir(), '.dsh', 'eva01-audio')
}

/** List the playable files in the drop-in directory (never recursive, never hidden). */
export function listAudio(dir) {
  let entries = []
  try {
    entries = readdirSync(dir, { withFileTypes: true })
  } catch (error) {
    return []
  }
  const out = []
  for (const entry of entries) {
    if (!entry.isFile() || entry.name.startsWith('.')) continue
    const type = CONTENT_TYPES[extname(entry.name).toLowerCase()]
    if (type === undefined) continue
    let bytes = 0
    try {
      bytes = statSync(join(dir, entry.name)).size
    } catch (error) {
      continue
    }
    if (bytes <= 0 || bytes > MAX_FILE_BYTES) continue
    out.push({ name: entry.name, bytes: bytes, type: type })
  }
  out.sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0))
  return out
}

/**
 * Resolve one requested file name inside the drop-in directory.
 * Returns undefined for anything that is not a plain, listed file name - so a
 * traversal attempt ("../../secrets") can never resolve, because the candidate
 * must appear in the directory listing itself.
 */
export function resolveAudio(dir, requested) {
  if (typeof requested !== 'string' || requested.length === 0) return undefined
  let name = requested
  try {
    name = decodeURIComponent(requested)
  } catch (error) {
    return undefined
  }
  if (name.includes('/') || name.includes('\\') || name.includes('\0') || name === '.' || name === '..') return undefined
  const hit = listAudio(dir).find((file) => file.name === name)
  if (hit === undefined) return undefined
  const full = join(dir, hit.name)
  if (resolve(full) !== resolve(join(dir, name))) return undefined
  return { path: full, type: hit.type, bytes: hit.bytes }
}

/**
 * Required services. Without this declaration the fiber applies before the
 * route registry exists, `ctx.get('webServer')` answers undefined, and the
 * whole audio route silently never mounts — which is exactly how the drop-in
 * files came to be ignored while every synthesized sound kept working.
 */
export const inject = ['webServer']

/** Host plugin body: mounts the read-only audio route when a web server exists. */
function apply(ctx) {
  if (ctx === undefined || ctx === null) return
  const webserver = ctx.webServer ?? (typeof ctx.get === 'function' ? ctx.get('webServer') : undefined)
  if (webserver === undefined || webserver === null) return
  const mount = () => webserver.register({
    kind: 'prefix',
    path: '/eva01-audio',
    handler: async (req, res) => {
      if (req.method !== 'GET' && req.method !== 'HEAD') {
        res.writeHead(405, { 'content-type': 'application/json; charset=utf-8' })
        res.end(JSON.stringify({ ok: false, error: 'only GET is allowed' }))
        return
      }
      const dir = audioDir()
      const url = String(req.url || '')
      const path = url.split('?')[0]
      if (path === '/eva01-audio/manifest' || path === '/eva01-audio/manifest/') {
        let writable = true
        try {
          if (!existsSync(dir)) mkdirSync(dir, { recursive: true })
        } catch (error) {
          writable = false
        }
        res.writeHead(200, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' })
        res.end(JSON.stringify({ ok: true, dir: dir, writable: writable, files: listAudio(dir) }))
        return
      }
      const prefix = '/eva01-audio/file/'
      if (path.startsWith(prefix)) {
        const hit = resolveAudio(dir, path.slice(prefix.length))
        if (hit === undefined) {
          res.writeHead(404, { 'content-type': 'application/json; charset=utf-8' })
          res.end(JSON.stringify({ ok: false, error: 'no such audio file' }))
          return
        }
        res.writeHead(200, {
          'content-type': hit.type,
          'content-length': String(hit.bytes),
          /* Content is user-owned and immutable per name; a short cache keeps a
             looping BGM from re-reading the file on every mood flip. */
          'cache-control': 'private, max-age=300',
        })
        if (req.method === 'HEAD') {
          res.end()
          return
        }
        createReadStream(hit.path).pipe(res)
        return
      }
      res.writeHead(404, { 'content-type': 'application/json; charset=utf-8' })
      res.end(JSON.stringify({ ok: false, error: 'unknown eva01-audio route' }))
    },
  })
  /* Tie the route's lifetime to the fiber when the host offers effects, so a
     reload disposes it instead of colliding with its own duplicate path. */
  if (typeof ctx.effect === 'function') ctx.effect(mount, 'eva-unit01: /eva01-audio routes')
  else mount()
}

export { apply }
