# NOTICE

This project is an unofficial, fan-made plugin.

"Neon Genesis Evangelion", "Evangelion", and "Unit-01" are trademarks of their
respective owners (Khara / GAINAX). This repository is not affiliated with,
endorsed by, or sponsored by them.

The plugin ships **no** copyrighted audio, sprites, or artwork:

- Every sound effect is synthesized at runtime with the Web Audio API from the
  recipes in `lib/client.js` (see `SFX_RESEARCH.md` for how the parameters were
  derived). Nothing is sampled from the show.
- The pet itself is hand-written SVG.
- Real audio is entirely opt-in and stays local: files a user drops into
  `~/.dsh/eva01-audio` are read from that user's own disk by the host route and
  are never bundled, uploaded, or redistributed by this project.

The MIT licence in `LICENSE` covers this project's own code only.
