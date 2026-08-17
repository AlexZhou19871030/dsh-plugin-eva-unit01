window.__ModuleLoader__.load({
	id: "@dsh-external/dsh-client-ui-eva-unit01",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		let react = require("react");
		/**
		 * `react-dom` is a platform seed word of the browser module loader (the boot
		 * table seeds `react`, `react/jsx-runtime`, `react-dom` and
		 * `react-dom/client`), so the pet can be portalled out of its slot cell into
		 * a body-level layer — the only way to escape the shell overlay layer's
		 * stacking context. A host that does not supply it is not an error: the pet
		 * then renders in place exactly as it did before.
		 */
		let reactDom;
		try {
			reactDom = require("react-dom");
		} catch (error) {
			reactDom = undefined;
		}

		//#region styles
		/** Package-owned stylesheet, injected once per page under a data-plugin tag. */
		const CSS = [
			".eva01-root{position:fixed;z-index:40;pointer-events:auto;user-select:none;-webkit-user-select:none;touch-action:none;cursor:grab;width:180px;display:flex;flex-direction:column;align-items:center;--eva-eye:#fcfcbb;--eva-glow:5px;--eva-line:rgba(150,110,255,.45);--eva-hud:#ffb347;--eva-aura:rgba(150,90,255,0);--eva-flow:rgba(140,200,255,0);--eva-field:rgba(180,255,140,0)}",
			/* Body-level layer the pet is portalled into. `.eva01-root` sits inside a
			   shell overlay cell whose own stacking context is capped (z-index:20),
			   so raising the pet's z-index cannot lift it above the sidebar panel
			   (z-index:50) — only leaving that subtree can. z-index 60 clears the
			   panel (50) and its toggle cluster (55) without burying host modals.
			   `pointer-events:none` is load-bearing: the layer covers the whole
			   viewport, so it must be invisible to hit testing. The pet itself
			   re-enables pointer events (`.eva01-root{pointer-events:auto}`). */
			".eva01-portal{position:fixed;left:0;top:0;right:0;bottom:0;pointer-events:none;z-index:60}",
			".eva01-root.is-drag{cursor:grabbing}",
			".eva01-root:hover{--eva-glow:8px}",
			".eva01-root.is-active{--eva-eye:#d4ff6a;--eva-hud:#8ae36a;--eva-line:rgba(138,227,106,.5);--eva-flow:rgba(150,235,255,.95);--eva-field:rgba(180,255,140,.75)}",
			".eva01-root.is-pending{--eva-eye:#ffc247;--eva-hud:#ffc247;--eva-line:rgba(255,194,71,.5)}",
			".eva01-root.is-tool{--eva-eye:#7ce0ff;--eva-hud:#7ce0ff;--eva-line:rgba(124,224,255,.5);--eva-flow:rgba(150,235,255,.95);--eva-field:rgba(124,224,255,.7)}",
			".eva01-root.is-alert{--eva-eye:#ff5a3c;--eva-glow:10px;--eva-hud:#ff5a3c;--eva-line:rgba(255,90,60,.55);--eva-aura:rgba(255,60,30,.34);--eva-field:rgba(255,90,60,.8)}",
			".eva01-root.is-berserk{--eva-eye:#ff2d1f;--eva-glow:12px;--eva-hud:#ff5f4d;--eva-line:rgba(255,70,40,.6);--eva-aura:rgba(255,60,30,.6);--eva-field:rgba(255,70,40,.85)}",
			".eva01-flip{transition:transform .25s ease}",
			".eva01-root.is-left .eva01-flip{transform:scaleX(-1)}",
			".eva01-stage{transform-origin:50% 100%}",
			".eva01-root.is-land .eva01-stage{animation:eva01-land .42s cubic-bezier(.3,1.4,.5,1)}",
			".eva01-figure{display:block;animation:eva01-float 3.9s ease-in-out infinite}",
			".eva01-root.is-active .eva01-figure{animation:eva01-float 2s ease-in-out infinite}",
			".eva01-root.is-tool .eva01-figure{animation:eva01-float 1.5s ease-in-out infinite}",
			".eva01-root.is-alert .eva01-figure{animation:eva01-alarmshake .9s ease-in-out infinite}",
			".eva01-root.is-berserk .eva01-figure{animation:eva01-shake .24s linear infinite}",
			".eva01-root.is-drag .eva01-figure{animation:eva01-hang 1.6s ease-in-out infinite}",
			".eva01-inner{transform-origin:150px 317px}",
			".eva01-root.is-recoil .eva01-inner{animation:eva01-recoil .26s ease-out}",
			".eva01-head{transform-origin:150px 122.7px;animation:eva01-sway 5.6s ease-in-out infinite}",
			".eva01-root.is-berserk .eva01-head{animation:eva01-roar .5s ease-in-out infinite alternate}",
			".eva01-jaw{transform-origin:162.8px 122.7px}",
			".eva01-chest{transform-origin:168.6px 241.6px;animation:eva01-breathe 3.9s ease-in-out infinite}",
			".eva01-root.is-active .eva01-chest{animation:eva01-breathe 2s ease-in-out infinite}",
			".eva01-armL{transform-origin:112px 166px;animation:eva01-armL 4.6s ease-in-out infinite}",
			".eva01-armR{transform-origin:227px 166px;animation:eva01-armR 5.3s ease-in-out infinite}",
			".eva01-legL{transform-origin:104px 241.6px}",
			".eva01-legR{transform-origin:228px 241.6px}",
			".eva01-pylonL{transform-origin:105px 142px}",
			".eva01-pylonR{transform-origin:220px 142px}",
			".eva01-cablewrap{transform-origin:236px 150px;animation:eva01-cable 4.4s ease-in-out infinite}",
			".eva01-root.is-drag .eva01-cablewrap{animation:eva01-cable 1.5s ease-in-out infinite}",
			".eva01-eye{fill:var(--eva-eye);filter:drop-shadow(0 0 var(--eva-glow) var(--eva-eye));transform-box:fill-box;transform-origin:center;transition:transform .09s ease,fill .3s ease}",
			".eva01-root.is-blink .eva01-eye,.eva01-root.is-blinkl .eva01-eyeL{transform:scaleY(.08)}",
			".eva01-shine{fill:#ffffff;opacity:.85}",
			".eva01-aura{fill:var(--eva-aura);opacity:0;transition:fill .25s}",
			".eva01-root.is-berserk .eva01-aura{animation:eva01-aura .95s ease-in-out infinite}",
			".eva01-root.is-alert .eva01-aura{animation:eva01-aura 1.1s ease-in-out infinite}",
			".eva01-core{filter:drop-shadow(0 0 5px #74d648);animation:eva01-core 2.6s ease-in-out infinite;transform-box:fill-box;transform-origin:center}",
			".eva01-root.is-active .eva01-core{animation:eva01-core .85s ease-in-out infinite}",
			".eva01-root.is-tool .eva01-core{animation:eva01-core .5s ease-in-out infinite}",
			".eva01-root.is-alert .eva01-core{animation:eva01-core .42s steps(2) infinite}",
			".eva01-hex{fill:none;stroke:var(--eva-field);stroke-width:2.4;opacity:0;transform-origin:150px 170px}",
			".eva01-root.is-active .eva01-hex,.eva01-root.is-berserk .eva01-hex{animation:eva01-hex 2.6s ease-out infinite}",
			".eva01-root.is-tool .eva01-hex{animation:eva01-hex 1.6s ease-out infinite}",
			".eva01-root.is-alert .eva01-hex{animation:eva01-hex 1.1s ease-out infinite}",
			".eva01-hex.h2{animation-delay:1.3s}",
			".eva01-scan{fill:var(--eva-flow);opacity:0}",
			".eva01-root.is-active .eva01-scan{opacity:.5;animation:eva01-scan 2.4s linear infinite}",
			".eva01-root.is-tool .eva01-scan{opacity:.6;animation:eva01-scan 1.15s linear infinite}",
			".eva01-flow{stroke:var(--eva-flow);stroke-width:4.5;fill:none;stroke-linecap:round;stroke-dasharray:11 74;opacity:0;transition:stroke .3s}",
			".eva01-root.is-active .eva01-flow{opacity:1;animation:eva01-flow 1.15s linear infinite}",
			".eva01-root.is-tool .eva01-flow{opacity:1;animation:eva01-flow .62s linear infinite}",
			".eva01-spark{fill:#ffd34d;opacity:0}",
			".eva01-root.is-berserk .eva01-spark{opacity:1;animation:eva01-spark .4s steps(2) infinite}",
			".eva01-shadow{fill:rgba(0,0,0,.34);transition:transform .2s ease,opacity .2s ease;transform-origin:152px 322px}",
			".eva01-root.is-drag .eva01-shadow{transform:scale(.72);opacity:.5}",
			".eva01-hud{margin-top:-6px;min-width:132px;font:600 9px/1.35 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;color:var(--eva-hud);background:linear-gradient(180deg,rgba(10,12,20,.92),rgba(6,8,14,.88));border:1px solid currentColor;border-radius:3px;padding:3px 7px 4px;text-align:center;letter-spacing:.05em;text-transform:uppercase;transition:color .3s;position:relative;overflow:hidden;clip-path:polygon(0 0,calc(100% - 6px) 0,100% 6px,100% 100%,6px 100%,0 calc(100% - 6px))}",
			".eva01-hud b{font-weight:700}",
			".eva01-hudscan{position:absolute;left:0;right:0;height:12px;top:-12px;background:linear-gradient(180deg,transparent,currentColor,transparent);opacity:.16;animation:eva01-hudscan 3.4s linear infinite}",
			".eva01-bar{height:3px;margin-top:3px;background:rgba(255,255,255,.14);border-radius:2px;overflow:hidden}",
			".eva01-bar > i{display:block;height:100%;background:currentColor;transition:width .5s ease}",
			".eva01-power{margin-top:2px;font-size:8px;opacity:.85;display:flex;align-items:center;justify-content:center;gap:4px}",
			".eva01-alarm{margin-top:2px;font-size:8px;letter-spacing:.12em;animation:eva01-alarm .82s steps(2) infinite}",
			".eva01-op{max-width:118px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
			".eva01-led{width:4px;height:4px;border-radius:50%;background:currentColor;animation:eva01-led 1.6s steps(2) infinite}",
			".eva01-wrap{position:absolute;left:50%;bottom:100%;transform:translateX(-50%);margin-bottom:6px;pointer-events:none}",
			".eva01-bubble{position:relative;width:max-content;max-width:212px;background:rgba(10,12,20,.94);color:#e9edf6;border:1px solid var(--eva-line);border-radius:10px;padding:7px 10px;font-size:12px;line-height:1.5;text-align:center;animation:eva01-in .2s ease-out}",
			".eva01-caret{position:absolute;left:50%;top:100%;width:8px;height:8px;margin:-5px 0 0 -4px;background:rgba(10,12,20,.94);border-right:1px solid var(--eva-line);border-bottom:1px solid var(--eva-line);transform:rotate(45deg)}",
			".eva01-tools{position:absolute;top:2px;right:0;display:flex;gap:4px;opacity:0;transition:opacity .15s;z-index:2}",
			".eva01-root:hover .eva01-tools{opacity:1}",
			".eva01-btn{width:18px;height:18px;padding:0;border-radius:50%;border:1px solid rgba(255,255,255,.22);background:rgba(12,14,22,.92);color:#cfd6e4;font:600 10px/1 ui-monospace,monospace;cursor:pointer;display:flex;align-items:center;justify-content:center}",
			".eva01-btn.is-off{color:#7a8090}",
			".eva01-orb{width:44px;height:44px;border-radius:50%;background:radial-gradient(circle at 34% 26%,#836caa,#2d1c46 72%);border:1px solid rgba(185,145,255,.55);box-shadow:0 6px 18px rgba(0,0,0,.45),0 0 14px rgba(140,90,220,.45);cursor:pointer;display:flex;align-items:center;justify-content:center;animation:eva01-float 3.9s ease-in-out infinite}",
			"@keyframes eva01-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-13px)}}",
			"@keyframes eva01-hang{0%,100%{transform:rotate(-2deg)}50%{transform:rotate(2deg)}}",
			"@keyframes eva01-shake{0%{transform:translate(0,0) rotate(0)}20%{transform:translate(-3px,1px) rotate(-1.3deg)}40%{transform:translate(3px,-2px) rotate(1.3deg)}60%{transform:translate(-2px,2px) rotate(-.8deg)}80%{transform:translate(3px,-1px) rotate(1deg)}100%{transform:translate(0,0) rotate(0)}}",
			"@keyframes eva01-alarmshake{0%,100%{transform:translate(0,0)}25%{transform:translate(-1.6px,-2px)}50%{transform:translate(0,-3px)}75%{transform:translate(1.6px,-2px)}}",
			"@keyframes eva01-alarm{0%{opacity:1}50%{opacity:.2}100%{opacity:1}}",
			"@keyframes eva01-land{0%{transform:scale(1,1)}30%{transform:scale(1.12,.88)}60%{transform:scale(.95,1.06)}100%{transform:scale(1,1)}}",
			"@keyframes eva01-recoil{0%{transform:scale(1)}35%{transform:scale(1.045)}100%{transform:scale(1)}}",
			"@keyframes eva01-sway{0%,100%{transform:rotate(-5deg) translateY(1px)}50%{transform:rotate(5deg) translateY(-1px)}}",
			"@keyframes eva01-roar{0%{transform:rotate(-3deg) translateY(-1px)}100%{transform:rotate(3deg) translateY(1px)}}",
			"@keyframes eva01-breathe{0%,100%{transform:scale(1,1)}50%{transform:scale(1.055,1.035)}}",
			"@keyframes eva01-armL{0%,100%{transform:rotate(-7deg)}50%{transform:rotate(6deg)}}",
			"@keyframes eva01-armR{0%,100%{transform:rotate(7deg)}50%{transform:rotate(-6deg)}}",
			"@keyframes eva01-cable{0%,100%{transform:rotate(-6deg)}50%{transform:rotate(6deg)}}",
			"@keyframes eva01-aura{0%,100%{opacity:.22;transform:scale(1)}50%{opacity:.62;transform:scale(1.045)}}",
			"@keyframes eva01-core{0%,100%{opacity:.68}50%{opacity:1}}",
			"@keyframes eva01-hex{0%{opacity:0;transform:scale(.35)}25%{opacity:.9}100%{opacity:0;transform:scale(1.12)}}",
			"@keyframes eva01-scan{0%{transform:translateY(30px)}100%{transform:translateY(330px)}}",
			"@keyframes eva01-flow{from{stroke-dashoffset:85}to{stroke-dashoffset:0}}",
			"@keyframes eva01-spark{0%{opacity:.25}50%{opacity:1}100%{opacity:.35}}",
			"@keyframes eva01-hudscan{0%{top:-12px}100%{top:100%}}",
			"@keyframes eva01-led{0%{opacity:.25}50%{opacity:1}100%{opacity:.25}}",
			"@keyframes eva01-in{from{opacity:0;transform:translateY(6px) scale(.96)}to{opacity:1;transform:none}}",
			".eva01-pylonL{animation:eva01-pylL 4.9s ease-in-out infinite}",
			".eva01-pylonR{animation:eva01-pylR 5.7s ease-in-out infinite}",
			".eva01-shadow{animation:eva01-shadowbob 3.9s ease-in-out infinite}",
			".eva01-root.is-active .eva01-shadow,.eva01-root.is-tool .eva01-shadow{animation-duration:2s}",
			"@keyframes eva01-pylL{0%,100%{transform:rotate(-2deg)}50%{transform:rotate(1.6deg)}}",
			"@keyframes eva01-pylR{0%,100%{transform:rotate(2deg)}50%{transform:rotate(-1.6deg)}}",
			"@keyframes eva01-shadowbob{0%,100%{transform:scale(1,1);opacity:.34}50%{transform:scale(.9,.9);opacity:.24}}",
			/* T6 armour parts get their own pivots so the action layer can drive them:
			   the knee/shin greaves, the gold-copper feet and the outboard head fins.
			   Only the fins idle on their own — armour plate that wobbles at rest
			   reads as rubber, so greaves and feet stay still until an action moves
			   them. */
			".eva01-greaveL{transform-origin:100px 267.2px}",
			".eva01-greaveR{transform-origin:233px 269.1px}",
			".eva01-footL{transform-origin:98px 293.3px}",
			".eva01-footR{transform-origin:240px 304px}",
			".eva01-core{transform-origin:165px 166.2px}",
			".eva01-finL{transform-origin:115.2px 69.5px;animation:eva01-finL 6.2s ease-in-out infinite}",
			".eva01-finR{transform-origin:228.3px 69px;animation:eva01-finR 5.4s ease-in-out infinite}",
			".eva01-root.is-active .eva01-finL,.eva01-root.is-active .eva01-finR{animation-duration:2.6s}",
			".eva01-root.is-tool .eva01-finL,.eva01-root.is-tool .eva01-finR{animation-duration:1.7s}",
			".eva01-root.is-alert .eva01-finL{animation:eva01-finL 1.15s ease-in-out infinite}",
			".eva01-root.is-alert .eva01-finR{animation:eva01-finR 1.15s ease-in-out infinite}",
			".eva01-root.is-berserk .eva01-finL{animation:eva01-finsnapL .34s steps(2) infinite alternate}",
			".eva01-root.is-berserk .eva01-finR{animation:eva01-finsnapR .34s steps(2) infinite alternate}",
			"@keyframes eva01-finL{0%,100%{transform:rotate(0) translateX(0)}50%{transform:rotate(-4deg) translateX(-1.5px)}}",
			"@keyframes eva01-finR{0%,100%{transform:rotate(0) translateX(0)}50%{transform:rotate(4deg) translateX(1.5px)}}",
			"@keyframes eva01-finsnapL{0%{transform:rotate(0) translateX(0)}100%{transform:rotate(-9deg) translateX(-3px)}}",
			"@keyframes eva01-finsnapR{0%{transform:rotate(0) translateX(0)}100%{transform:rotate(9deg) translateX(3px)}}",
			/* Secondary motion on the shipped locomotion beats: the feet roll and the
			   greaves flex a frame behind the thigh, which is what keeps the legs from
			   reading as one rigid paddle. */
			".eva01-root.is-act-walk .eva01-footL{animation:eva01-footrollL .55s ease-in-out 2 both}",
			".eva01-root.is-act-walk .eva01-footR{animation:eva01-footrollR .55s ease-in-out 2 both}",
			".eva01-root.is-act-walk .eva01-greaveL{animation:eva01-greaveflexL .55s ease-in-out 2 both}",
			".eva01-root.is-act-walk .eva01-greaveR{animation:eva01-greaveflexR .55s ease-in-out 2 both}",
			".eva01-root.is-act-hop .eva01-footL,.eva01-root.is-act-hop .eva01-footR{animation:eva01-foottoe .9s ease-in-out 1 both}",
			".eva01-root.is-act-stomp .eva01-footR{animation:eva01-footslam .84s ease-out 1 both}",
			".eva01-root.is-act-stomp .eva01-greaveR{animation:eva01-greaveflexR .84s ease-out 1 both}",
			"@keyframes eva01-footrollL{0%,100%{transform:rotate(0)}25%{transform:rotate(-7deg)}75%{transform:rotate(5deg)}}",
			"@keyframes eva01-footrollR{0%,100%{transform:rotate(0)}25%{transform:rotate(6deg)}75%{transform:rotate(-7deg)}}",
			"@keyframes eva01-greaveflexL{0%,100%{transform:translateY(0) rotate(0)}30%{transform:translateY(-1.5px) rotate(-3deg)}}",
			"@keyframes eva01-greaveflexR{0%,100%{transform:translateY(0) rotate(0)}70%{transform:translateY(-1.5px) rotate(3deg)}}",
			"@keyframes eva01-foottoe{0%,100%{transform:rotate(0)}45%{transform:rotate(-13deg)}}",
			"@keyframes eva01-footslam{0%,100%{transform:scale(1,1) rotate(0)}45%{transform:scale(1.06,.86) rotate(2deg)}70%{transform:scale(1.02,.96) rotate(0)}}",
			".eva01-root.is-act-wave .eva01-armR{animation:eva01-wave 1.15s cubic-bezier(.34,.9,.4,1) 1 both}",
			".eva01-root.is-act-wave .eva01-head{animation:eva01-waveHead 1.15s ease-in-out 1 both}",
			".eva01-root.is-act-nod .eva01-head{animation:eva01-nod .78s ease-in-out 1 both}",
			".eva01-root.is-act-deny .eva01-head{animation:eva01-deny .76s ease-in-out 1 both}",
			".eva01-root.is-act-look .eva01-head{animation:eva01-look 2.4s ease-in-out 1 both}",
			".eva01-root.is-act-look .eva01-eye{animation:eva01-lookEye 2.4s ease-in-out 1 both}",
			".eva01-root.is-act-stretch .eva01-stage{animation:eva01-stretch 1.7s ease-in-out 1 both}",
			".eva01-root.is-act-stretch .eva01-armL{animation:eva01-stretchArmL 1.7s ease-in-out 1 both}",
			".eva01-root.is-act-stretch .eva01-armR{animation:eva01-stretchArmR 1.7s ease-in-out 1 both}",
			".eva01-root.is-act-stretch .eva01-head{animation:eva01-stretchHead 1.7s ease-in-out 1 both}",
			".eva01-root.is-act-hop .eva01-stage{animation:eva01-hop .9s cubic-bezier(.3,1.25,.5,1) 1 both}",
			".eva01-root.is-act-hop .eva01-legL,.eva01-root.is-act-hop .eva01-legR{animation:eva01-hopLeg .9s ease-in-out 1 both}",
			".eva01-root.is-act-hop .eva01-cablewrap{animation:eva01-hopCable .9s ease-in-out 1 both}",
			".eva01-root.is-act-walk .eva01-stage{animation:eva01-walk .55s ease-in-out 2 both}",
			".eva01-root.is-act-walk .eva01-legL{animation:eva01-walkLegL .55s ease-in-out 2 both}",
			".eva01-root.is-act-walk .eva01-legR{animation:eva01-walkLegR .55s ease-in-out 2 both}",
			".eva01-root.is-act-walk .eva01-armL{animation:eva01-walkArmL .55s ease-in-out 2 both}",
			".eva01-root.is-act-walk .eva01-armR{animation:eva01-walkArmR .55s ease-in-out 2 both}",
			".eva01-root.is-act-stomp .eva01-stage{animation:eva01-stomp .84s cubic-bezier(.3,1.3,.5,1) 1 both}",
			".eva01-root.is-act-stomp .eva01-legL{animation:eva01-stompLegL .84s ease-out 1 both}",
			".eva01-root.is-act-stomp .eva01-legR{animation:eva01-stompLegR .84s ease-out 1 both}",
			".eva01-root.is-act-charge .eva01-stage{animation:eva01-charge 1.5s cubic-bezier(.3,1.2,.4,1) 1 both}",
			".eva01-root.is-act-charge .eva01-head{animation:eva01-chargeHead 1.5s ease-in-out 1 both}",
			".eva01-root.is-act-charge .eva01-jaw{animation:eva01-jawopen 1.5s ease-in-out 1 both}",
			".eva01-root.is-act-roar .eva01-stage{animation:eva01-roarBody 1.6s ease-in-out 1 both}",
			".eva01-root.is-act-roar .eva01-head{animation:eva01-roarHead 1.6s ease-in-out 1 both}",
			".eva01-root.is-act-roar .eva01-jaw{animation:eva01-jawopen 1.6s ease-out 1 both}",
			".eva01-root.is-act-salute .eva01-armR{animation:eva01-salute 1.25s cubic-bezier(.3,1.2,.5,1) 1 both}",
			".eva01-root.is-act-shiver .eva01-inner{animation:eva01-shiver .9s linear 1 both}",
			".eva01-root.is-berserk .eva01-jaw{animation:eva01-jawchomp .46s ease-in-out infinite alternate}",
			"@keyframes eva01-wave{0%{transform:rotate(0)}16%{transform:rotate(-72deg)}32%{transform:rotate(-56deg)}48%{transform:rotate(-78deg)}64%{transform:rotate(-58deg)}80%{transform:rotate(-74deg)}100%{transform:rotate(0)}}",
			"@keyframes eva01-waveHead{0%,100%{transform:rotate(0)}40%{transform:rotate(-6deg)}70%{transform:rotate(4deg)}}",
			"@keyframes eva01-nod{0%{transform:rotate(0) translateY(0)}35%{transform:rotate(9deg) translateY(6px)}70%{transform:rotate(-3deg) translateY(-2px)}100%{transform:rotate(0) translateY(0)}}",
			"@keyframes eva01-deny{0%,100%{transform:rotate(0)}20%{transform:rotate(-13deg)}45%{transform:rotate(12deg)}70%{transform:rotate(-8deg)}88%{transform:rotate(5deg)}}",
			"@keyframes eva01-look{0%{transform:rotate(0)}14%{transform:rotate(-17deg)}38%{transform:rotate(-17deg)}58%{transform:rotate(16deg)}82%{transform:rotate(16deg)}100%{transform:rotate(0)}}",
			"@keyframes eva01-lookEye{0%,100%{transform:translateX(0)}14%,38%{transform:translateX(-3px)}58%,82%{transform:translateX(3px)}}",
			"@keyframes eva01-stretch{0%{transform:scale(1,1) translateY(0)}18%{transform:scale(1.05,.93) translateY(5px)}52%{transform:scale(.94,1.1) translateY(-12px)}78%{transform:scale(1.03,.97) translateY(2px)}100%{transform:scale(1,1) translateY(0)}}",
			"@keyframes eva01-stretchArmL{0%,100%{transform:rotate(0)}50%{transform:rotate(38deg)}}",
			"@keyframes eva01-stretchArmR{0%,100%{transform:rotate(0)}50%{transform:rotate(-38deg)}}",
			"@keyframes eva01-stretchHead{0%,100%{transform:rotate(0) translateY(0)}52%{transform:rotate(0) translateY(-5px)}}",
			"@keyframes eva01-hop{0%{transform:translateY(0) scale(1,1)}18%{transform:translateY(3px) scale(1.08,.89)}42%{transform:translateY(-30px) scale(.93,1.1)}62%{transform:translateY(-28px) scale(.97,1.04)}84%{transform:translateY(4px) scale(1.1,.87)}100%{transform:translateY(0) scale(1,1)}}",
			"@keyframes eva01-hopLeg{0%,100%{transform:rotate(0)}45%{transform:rotate(-17deg)}}",
			"@keyframes eva01-hopCable{0%,100%{transform:rotate(0)}55%{transform:rotate(12deg)}80%{transform:rotate(-7deg)}}",
			"@keyframes eva01-walk{0%,100%{transform:translateX(0) translateY(0)}25%{transform:translateX(-6px) translateY(-5px)}50%{transform:translateX(-10px) translateY(0)}75%{transform:translateX(-4px) translateY(-5px)}}",
			"@keyframes eva01-walkLegL{0%,100%{transform:rotate(0)}25%{transform:rotate(-20deg)}50%{transform:rotate(0)}75%{transform:rotate(15deg)}}",
			"@keyframes eva01-walkLegR{0%,100%{transform:rotate(0)}25%{transform:rotate(16deg)}50%{transform:rotate(0)}75%{transform:rotate(-20deg)}}",
			"@keyframes eva01-walkArmL{0%,100%{transform:rotate(0)}25%{transform:rotate(17deg)}75%{transform:rotate(-17deg)}}",
			"@keyframes eva01-walkArmR{0%,100%{transform:rotate(0)}25%{transform:rotate(-17deg)}75%{transform:rotate(17deg)}}",
			"@keyframes eva01-stomp{0%{transform:translateY(0) scale(1,1)}25%{transform:translateY(-9px) scale(.98,1.04)}55%{transform:translateY(4px) scale(1.07,.92)}75%{transform:translateY(0) scale(.99,1.01)}100%{transform:translateY(0) scale(1,1)}}",
			"@keyframes eva01-stompLegL{0%,100%{transform:rotate(0)}30%{transform:rotate(-13deg)}60%{transform:rotate(4deg)}}",
			"@keyframes eva01-stompLegR{0%,100%{transform:rotate(0)}45%{transform:rotate(11deg)}75%{transform:rotate(-4deg)}}",
			"@keyframes eva01-charge{0%{transform:scale(1,1) translateY(0)}30%{transform:scale(1.1,.85) translateY(14px)}46%{transform:scale(1.1,.85) translateY(14px)}62%{transform:scale(.89,1.15) translateY(-16px)}80%{transform:scale(1.04,.97) translateY(2px)}100%{transform:scale(1,1) translateY(0)}}",
			"@keyframes eva01-chargeHead{0%,100%{transform:rotate(0) translateY(0)}34%{transform:rotate(6deg) translateY(6px)}64%{transform:rotate(-15deg) translateY(-7px)}}",
			"@keyframes eva01-roarBody{0%,100%{transform:translateY(0) scale(1,1)}22%{transform:translateY(-6px) scale(.96,1.06)}40%{transform:translateY(-4px) scale(1.04,.98)}60%{transform:translateY(-5px) scale(.98,1.04)}80%{transform:translateY(-2px) scale(1.03,.98)}}",
			"@keyframes eva01-roarHead{0%,100%{transform:rotate(0) translateY(0)}30%{transform:rotate(-18deg) translateY(-4px)}70%{transform:rotate(-14deg) translateY(-3px)}}",
			"@keyframes eva01-jawopen{0%{transform:translateY(0) rotate(0)}22%{transform:translateY(11px) rotate(7deg)}72%{transform:translateY(11px) rotate(7deg)}100%{transform:translateY(0) rotate(0)}}",
			"@keyframes eva01-jawchomp{0%{transform:translateY(5px) rotate(4deg)}100%{transform:translateY(19px) rotate(13deg)}}",
			"@keyframes eva01-salute{0%{transform:rotate(0)}22%{transform:rotate(-96deg)}62%{transform:rotate(-92deg)}100%{transform:rotate(0)}}",
			"@keyframes eva01-shiver{0%,100%{transform:translateX(0)}20%{transform:translateX(-3px)}40%{transform:translateX(3px)}60%{transform:translateX(-2px)}80%{transform:translateX(2px)}}",
			/* ---- T7 action layer --------------------------------------------------
			   Ten more discrete beats. Every rule below is one-shot (`1 both`) and
			   every @keyframes starts and ends on identity, because the JS timer rips
			   the `is-act-*` class off at ms + 40 and a non-identity 100% would snap
			   the part back in one frame. Durations here must stay <= the `ms` field
			   in ACTIONS. */
			/* slash: the Progressive Knife beat — pull, wind up, one committed arc. */
			".eva01-root.is-act-slash .eva01-armR{animation:eva01-slashArm 1.05s cubic-bezier(.2,.9,.3,1) 1 both}",
			".eva01-root.is-act-slash .eva01-stage{animation:eva01-slashBody 1.05s ease-in-out 1 both}",
			".eva01-root.is-act-slash .eva01-head{animation:eva01-slashHead 1.05s ease-in-out 1 both}",
			".eva01-root.is-act-slash .eva01-finL,.eva01-root.is-act-slash .eva01-finR{animation:eva01-slashFin 1.05s ease-out 1 both}",
			"@keyframes eva01-slashArm{0%,100%{transform:rotate(0)}22%{transform:rotate(-58deg)}34%{transform:rotate(-66deg)}60%{transform:rotate(74deg)}78%{transform:rotate(54deg)}}",
			"@keyframes eva01-slashBody{0%,100%{transform:translateX(0) rotate(0)}30%{transform:translateX(-4px) rotate(-3deg)}60%{transform:translateX(6px) rotate(4deg)}82%{transform:translateX(2px) rotate(1deg)}}",
			"@keyframes eva01-slashHead{0%,100%{transform:rotate(0)}30%{transform:rotate(-7deg)}60%{transform:rotate(6deg)}}",
			"@keyframes eva01-slashFin{0%,100%{transform:rotate(0) translateX(0)}55%{transform:rotate(-6deg) translateX(-2px)}}",
			/* unbind: berserk-only. Both hands hook the jaw restraint and tear it open. */
			".eva01-root.is-act-unbind .eva01-jaw{animation:eva01-unbindJaw 1.4s cubic-bezier(.3,1.4,.4,1) 1 both}",
			".eva01-root.is-act-unbind .eva01-armL{animation:eva01-unbindArmL 1.4s ease-in-out 1 both}",
			".eva01-root.is-act-unbind .eva01-armR{animation:eva01-unbindArmR 1.4s ease-in-out 1 both}",
			".eva01-root.is-act-unbind .eva01-head{animation:eva01-unbindHead 1.4s ease-in-out 1 both}",
			".eva01-root.is-act-unbind .eva01-inner{animation:eva01-unbindBody 1.4s ease-in-out 1 both}",
			".eva01-root.is-act-unbind .eva01-finL{animation:eva01-unbindFinL 1.4s ease-out 1 both}",
			".eva01-root.is-act-unbind .eva01-finR{animation:eva01-unbindFinR 1.4s ease-out 1 both}",
			"@keyframes eva01-unbindJaw{0%,100%{transform:translateY(0) rotate(0)}30%{transform:translateY(2px) rotate(1deg)}55%{transform:translateY(16px) rotate(10deg)}80%{transform:translateY(13px) rotate(8deg)}}",
			"@keyframes eva01-unbindArmL{0%,100%{transform:rotate(0)}28%{transform:rotate(-44deg)}52%{transform:rotate(-18deg)}74%{transform:rotate(-52deg)}}",
			"@keyframes eva01-unbindArmR{0%,100%{transform:rotate(0)}28%{transform:rotate(44deg)}52%{transform:rotate(18deg)}74%{transform:rotate(52deg)}}",
			"@keyframes eva01-unbindHead{0%,100%{transform:rotate(0) translateY(0)}34%{transform:rotate(4deg) translateY(3px)}58%{transform:rotate(-13deg) translateY(-5px)}80%{transform:rotate(-9deg) translateY(-4px)}}",
			"@keyframes eva01-unbindBody{0%,100%{transform:translateY(0) scale(1,1)}34%{transform:translateY(4px) scale(1.03,.96)}60%{transform:translateY(-5px) scale(.97,1.05)}}",
			"@keyframes eva01-unbindFinL{0%,100%{transform:rotate(0) translateX(0)}45%{transform:rotate(-14deg) translateX(-4px)}75%{transform:rotate(-10deg) translateX(-3px)}}",
			"@keyframes eva01-unbindFinR{0%,100%{transform:rotate(0) translateX(0)}45%{transform:rotate(14deg) translateX(4px)}75%{transform:rotate(10deg) translateX(3px)}}",
			/* guard: A.T. field block — arms cross, weight sinks, one hex ring flares. */
			".eva01-root.is-act-guard .eva01-armL{animation:eva01-guardArmL 1.2s cubic-bezier(.25,1.2,.4,1) 1 both}",
			".eva01-root.is-act-guard .eva01-armR{animation:eva01-guardArmR 1.2s cubic-bezier(.25,1.2,.4,1) 1 both}",
			".eva01-root.is-act-guard .eva01-stage{animation:eva01-guardBody 1.2s ease-out 1 both}",
			".eva01-root.is-act-guard .eva01-hex{animation:eva01-guardHex 1.2s ease-out 1 both}",
			".eva01-root.is-act-guard .eva01-head{animation:eva01-guardHead 1.2s ease-out 1 both}",
			".eva01-root.is-act-guard .eva01-greaveL{animation:eva01-guardKneeL 1.2s ease-out 1 both}",
			".eva01-root.is-act-guard .eva01-greaveR{animation:eva01-guardKneeR 1.2s ease-out 1 both}",
			"@keyframes eva01-guardArmL{0%,100%{transform:rotate(0)}25%{transform:rotate(-62deg)}70%{transform:rotate(-56deg)}}",
			"@keyframes eva01-guardArmR{0%,100%{transform:rotate(0)}25%{transform:rotate(62deg)}70%{transform:rotate(56deg)}}",
			"@keyframes eva01-guardBody{0%,100%{transform:translateY(0) scale(1,1)}30%{transform:translateY(5px) scale(1.04,.95)}70%{transform:translateY(3px) scale(1.02,.97)}}",
			"@keyframes eva01-guardHex{0%,100%{opacity:0;transform:scale(1)}18%{opacity:.9;transform:scale(.72)}55%{opacity:.75;transform:scale(1.02)}88%{opacity:.15;transform:scale(1.1)}}",
			"@keyframes eva01-guardHead{0%,100%{transform:rotate(0) translateY(0)}35%{transform:rotate(0) translateY(3px)}}",
			"@keyframes eva01-guardKneeL{0%,100%{transform:translateY(0) rotate(0)}35%{transform:translateY(2px) rotate(-5deg)}70%{transform:translateY(1px) rotate(-3deg)}}",
			"@keyframes eva01-guardKneeR{0%,100%{transform:translateY(0) rotate(0)}35%{transform:translateY(2px) rotate(5deg)}70%{transform:translateY(1px) rotate(3deg)}}",
			/* shutdown: internal power runs out — head droops, eyes brown out, knees give. */
			".eva01-root.is-act-shutdown .eva01-stage{animation:eva01-shutBody 1.8s cubic-bezier(.4,0,.6,1) 1 both}",
			".eva01-root.is-act-shutdown .eva01-head{animation:eva01-shutHead 1.8s ease-in 1 both}",
			".eva01-root.is-act-shutdown .eva01-eye{animation:eva01-shutEye 1.8s linear 1 both}",
			".eva01-root.is-act-shutdown .eva01-armL{animation:eva01-shutArmL 1.8s ease-in 1 both}",
			".eva01-root.is-act-shutdown .eva01-armR{animation:eva01-shutArmR 1.8s ease-in 1 both}",
			".eva01-root.is-act-shutdown .eva01-greaveL{animation:eva01-shutKneeL 1.8s ease-in 1 both}",
			".eva01-root.is-act-shutdown .eva01-greaveR{animation:eva01-shutKneeR 1.8s ease-in 1 both}",
			".eva01-root.is-act-shutdown .eva01-finL{animation:eva01-shutFinL 1.8s ease-in 1 both}",
			".eva01-root.is-act-shutdown .eva01-finR{animation:eva01-shutFinR 1.8s ease-in 1 both}",
			"@keyframes eva01-shutBody{0%,100%{transform:translateY(0) scale(1,1)}45%{transform:translateY(6px) scale(1.03,.94)}72%{transform:translateY(9px) scale(1.05,.9)}92%{transform:translateY(3px) scale(1.01,.98)}}",
			"@keyframes eva01-shutHead{0%,100%{transform:rotate(0) translateY(0)}40%{transform:rotate(9deg) translateY(4px)}75%{transform:rotate(14deg) translateY(7px)}}",
			"@keyframes eva01-shutEye{0%,100%{opacity:1}28%{opacity:.28}40%{opacity:.9}58%{opacity:.1}80%{opacity:.05}92%{opacity:.55}}",
			"@keyframes eva01-shutArmL{0%,100%{transform:rotate(0)}62%{transform:rotate(-13deg)}}",
			"@keyframes eva01-shutArmR{0%,100%{transform:rotate(0)}62%{transform:rotate(13deg)}}",
			"@keyframes eva01-shutKneeL{0%,100%{transform:translateY(0) rotate(0)}72%{transform:translateY(3px) rotate(-4deg)}}",
			"@keyframes eva01-shutKneeR{0%,100%{transform:translateY(0) rotate(0)}72%{transform:translateY(3px) rotate(4deg)}}",
			"@keyframes eva01-shutFinL{0%,100%{transform:rotate(0) translateX(0)}70%{transform:rotate(7deg) translateX(1px)}}",
			"@keyframes eva01-shutFinR{0%,100%{transform:rotate(0) translateX(0)}70%{transform:rotate(-7deg) translateX(-1px)}}",
			/* turn: pivot in place. The body squeezes on X instead of faking a 3D spin. */
			".eva01-root.is-act-turn .eva01-inner{animation:eva01-turnBody .9s ease-in-out 1 both}",
			".eva01-root.is-act-turn .eva01-head{animation:eva01-turnHead .9s ease-in-out 1 both}",
			".eva01-root.is-act-turn .eva01-legL{animation:eva01-turnLegL .9s ease-in-out 1 both}",
			".eva01-root.is-act-turn .eva01-legR{animation:eva01-turnLegR .9s ease-in-out 1 both}",
			".eva01-root.is-act-turn .eva01-footL,.eva01-root.is-act-turn .eva01-footR{animation:eva01-turnFoot .9s ease-in-out 1 both}",
			"@keyframes eva01-turnBody{0%,100%{transform:scaleX(1)}32%{transform:scaleX(.46)}50%{transform:scaleX(.32)}72%{transform:scaleX(.6)}}",
			"@keyframes eva01-turnHead{0%,100%{transform:rotate(0)}25%{transform:rotate(-10deg)}55%{transform:rotate(8deg)}80%{transform:rotate(3deg)}}",
			"@keyframes eva01-turnLegL{0%,100%{transform:rotate(0)}40%{transform:rotate(9deg)}}",
			"@keyframes eva01-turnLegR{0%,100%{transform:rotate(0)}40%{transform:rotate(-9deg)}}",
			"@keyframes eva01-turnFoot{0%,100%{transform:scaleX(1)}45%{transform:scaleX(.62)}}",
			/* crouch: sink onto the greaves and hold, then come back up. */
			".eva01-root.is-act-crouch .eva01-stage{animation:eva01-crouchBody 1.25s cubic-bezier(.4,0,.4,1) 1 both}",
			".eva01-root.is-act-crouch .eva01-greaveL{animation:eva01-crouchKneeL 1.25s ease-in-out 1 both}",
			".eva01-root.is-act-crouch .eva01-greaveR{animation:eva01-crouchKneeR 1.25s ease-in-out 1 both}",
			".eva01-root.is-act-crouch .eva01-legL{animation:eva01-crouchLegL 1.25s ease-in-out 1 both}",
			".eva01-root.is-act-crouch .eva01-legR{animation:eva01-crouchLegR 1.25s ease-in-out 1 both}",
			".eva01-root.is-act-crouch .eva01-head{animation:eva01-crouchHead 1.25s ease-in-out 1 both}",
			".eva01-root.is-act-crouch .eva01-footL,.eva01-root.is-act-crouch .eva01-footR{animation:eva01-crouchFoot 1.25s ease-in-out 1 both}",
			"@keyframes eva01-crouchBody{0%,100%{transform:translateY(0) scale(1,1)}35%{transform:translateY(13px) scale(1.06,.87)}68%{transform:translateY(13px) scale(1.06,.87)}88%{transform:translateY(-2px) scale(.98,1.03)}}",
			"@keyframes eva01-crouchKneeL{0%,100%{transform:translateY(0) rotate(0)}40%{transform:translateY(-3px) rotate(-7deg)}68%{transform:translateY(-3px) rotate(-7deg)}}",
			"@keyframes eva01-crouchKneeR{0%,100%{transform:translateY(0) rotate(0)}40%{transform:translateY(-3px) rotate(7deg)}68%{transform:translateY(-3px) rotate(7deg)}}",
			"@keyframes eva01-crouchLegL{0%,100%{transform:rotate(0)}40%{transform:rotate(-6deg)}68%{transform:rotate(-6deg)}}",
			"@keyframes eva01-crouchLegR{0%,100%{transform:rotate(0)}40%{transform:rotate(6deg)}68%{transform:rotate(6deg)}}",
			"@keyframes eva01-crouchHead{0%,100%{transform:rotate(0) translateY(0)}45%{transform:rotate(5deg) translateY(4px)}68%{transform:rotate(5deg) translateY(4px)}}",
			"@keyframes eva01-crouchFoot{0%,100%{transform:scale(1,1)}45%{transform:scale(1.05,.92)}68%{transform:scale(1.05,.92)}}",
			/* scan: slow sensor sweep. The fins lead the head and the eyes strobe. */
			".eva01-root.is-act-scan .eva01-head{animation:eva01-scanHead 2.2s ease-in-out 1 both}",
			".eva01-root.is-act-scan .eva01-finL{animation:eva01-scanFinL 2.2s ease-in-out 1 both}",
			".eva01-root.is-act-scan .eva01-finR{animation:eva01-scanFinR 2.2s ease-in-out 1 both}",
			".eva01-root.is-act-scan .eva01-eye{animation:eva01-scanEye 2.2s linear 1 both}",
			"@keyframes eva01-scanHead{0%,100%{transform:rotate(0)}18%{transform:rotate(-14deg)}40%{transform:rotate(-12deg)}62%{transform:rotate(15deg)}84%{transform:rotate(13deg)}}",
			"@keyframes eva01-scanFinL{0%,100%{transform:rotate(0) translateX(0)}20%{transform:rotate(-11deg) translateX(-3px)}62%{transform:rotate(-2deg) translateX(0)}}",
			"@keyframes eva01-scanFinR{0%,100%{transform:rotate(0) translateX(0)}25%{transform:rotate(3deg) translateX(1px)}66%{transform:rotate(12deg) translateX(3px)}}",
			"@keyframes eva01-scanEye{0%,100%{opacity:1}12%{opacity:.32}24%{opacity:1}56%{opacity:.32}68%{opacity:1}}",
			/* tapcore: knuckles the S2 core twice, which flashes under the hit. */
			".eva01-root.is-act-tapcore .eva01-armR{animation:eva01-tapArm 1.15s ease-in-out 1 both}",
			".eva01-root.is-act-tapcore .eva01-core{animation:eva01-tapCore 1.15s ease-out 1 both}",
			".eva01-root.is-act-tapcore .eva01-head{animation:eva01-tapHead 1.15s ease-in-out 1 both}",
			"@keyframes eva01-tapArm{0%,100%{transform:rotate(0)}22%{transform:rotate(-34deg)}38%{transform:rotate(-24deg)}54%{transform:rotate(-34deg)}70%{transform:rotate(-26deg)}}",
			"@keyframes eva01-tapCore{0%,100%{opacity:.68;transform:scale(1)}40%{opacity:1;transform:scale(1.14)}56%{opacity:.8;transform:scale(1)}72%{opacity:1;transform:scale(1.1)}}",
			"@keyframes eva01-tapHead{0%,100%{transform:rotate(0) translateY(0)}45%{transform:rotate(3deg) translateY(2px)}}",
			/* tiptoe: rises onto the brass insteps and settles back down. */
			".eva01-root.is-act-tiptoe .eva01-stage{animation:eva01-tiptoeBody 1.4s ease-in-out 1 both}",
			".eva01-root.is-act-tiptoe .eva01-footL{animation:eva01-tiptoeFootL 1.4s ease-in-out 1 both}",
			".eva01-root.is-act-tiptoe .eva01-footR{animation:eva01-tiptoeFootR 1.4s ease-in-out 1 both}",
			".eva01-root.is-act-tiptoe .eva01-armL{animation:eva01-tiptoeArmL 1.4s ease-in-out 1 both}",
			".eva01-root.is-act-tiptoe .eva01-armR{animation:eva01-tiptoeArmR 1.4s ease-in-out 1 both}",
			".eva01-root.is-act-tiptoe .eva01-greaveL,.eva01-root.is-act-tiptoe .eva01-greaveR{animation:eva01-tiptoeKnee 1.4s ease-in-out 1 both}",
			"@keyframes eva01-tiptoeBody{0%,100%{transform:translateY(0) scale(1,1)}20%{transform:translateY(3px) scale(1.03,.96)}50%{transform:translateY(-9px) scale(.97,1.05)}74%{transform:translateY(-7px) scale(.98,1.04)}}",
			"@keyframes eva01-tiptoeFootL{0%,100%{transform:rotate(0) translateY(0)}50%{transform:rotate(-16deg) translateY(2px)}74%{transform:rotate(-13deg) translateY(2px)}}",
			"@keyframes eva01-tiptoeFootR{0%,100%{transform:rotate(0) translateY(0)}50%{transform:rotate(15deg) translateY(2px)}74%{transform:rotate(12deg) translateY(2px)}}",
			"@keyframes eva01-tiptoeArmL{0%,100%{transform:rotate(0)}52%{transform:rotate(-21deg)}}",
			"@keyframes eva01-tiptoeArmR{0%,100%{transform:rotate(0)}52%{transform:rotate(21deg)}}",
			"@keyframes eva01-tiptoeKnee{0%,100%{transform:translateY(0) rotate(0)}52%{transform:translateY(-2px) rotate(0)}}",
			/* rebound: took a hit, absorbs it, snaps back into stance. */
			".eva01-root.is-act-rebound .eva01-stage{animation:eva01-reboundBody .8s cubic-bezier(.2,1.3,.4,1) 1 both}",
			".eva01-root.is-act-rebound .eva01-head{animation:eva01-reboundHead .8s ease-out 1 both}",
			".eva01-root.is-act-rebound .eva01-armL{animation:eva01-reboundArmL .8s ease-out 1 both}",
			".eva01-root.is-act-rebound .eva01-armR{animation:eva01-reboundArmR .8s ease-out 1 both}",
			".eva01-root.is-act-rebound .eva01-finL{animation:eva01-reboundFinL .8s ease-out 1 both}",
			".eva01-root.is-act-rebound .eva01-finR{animation:eva01-reboundFinR .8s ease-out 1 both}",
			".eva01-root.is-act-rebound .eva01-footL,.eva01-root.is-act-rebound .eva01-footR{animation:eva01-reboundFoot .8s ease-out 1 both}",
			"@keyframes eva01-reboundBody{0%,100%{transform:translateX(0) rotate(0)}18%{transform:translateX(9px) rotate(4deg)}44%{transform:translateX(-6px) rotate(-3deg)}70%{transform:translateX(3px) rotate(1.5deg)}}",
			"@keyframes eva01-reboundHead{0%,100%{transform:rotate(0) translateY(0)}20%{transform:rotate(11deg) translateY(2px)}50%{transform:rotate(-6deg) translateY(-1px)}}",
			"@keyframes eva01-reboundArmL{0%,100%{transform:rotate(0)}22%{transform:rotate(26deg)}55%{transform:rotate(-9deg)}}",
			"@keyframes eva01-reboundArmR{0%,100%{transform:rotate(0)}22%{transform:rotate(31deg)}55%{transform:rotate(-11deg)}}",
			"@keyframes eva01-reboundFinL{0%,100%{transform:rotate(0) translateX(0)}25%{transform:rotate(10deg) translateX(2px)}}",
			"@keyframes eva01-reboundFinR{0%,100%{transform:rotate(0) translateX(0)}25%{transform:rotate(-10deg) translateX(-2px)}}",
			"@keyframes eva01-reboundFoot{0%,100%{transform:scale(1,1) rotate(0)}25%{transform:scale(1.05,.93) rotate(3deg)}}",
			/* Berserk colour grade, measured off the berserk reference art rather than
			   guessed: in that image the mid purple sits at #393172 (vs #5e369c calm),
			   the greys at #616371 and the whole figure is rim-lit by a blood-red field
			   (#da3533 covers 12.7% of the frame). brightness(.76) takes #5e369c to
			   ~#472a76 and the red drop-shadow supplies the backlight; the eye colour
			   and AT field already switch through the --eva-* vars above. */
			/* T17 berserk grade re-fitted to image B measured INSIDE the character mask:
			   purple median #463c75 (idle sprite is #5e369c -> ratio .81), green #559e57,
			   black organic tissue #15151a over 28% of the body, red #892426. */
			".eva01-root.is-berserk .eva01-inner{filter:brightness(.8) saturate(.93) contrast(1.15) drop-shadow(0 0 10px rgba(216,53,51,.6))}",
			".eva01-horn,.eva01-tail,.eva01-eyeslit,.eva01-eyevein,.eva01-fangs{opacity:0}",
			".eva01-horn{transform-box:fill-box;transform-origin:50% 100%}",
			".eva01-root.is-berserk .eva01-horn{opacity:1;animation:eva01-hornrise .62s cubic-bezier(.2,1.5,.4,1) 1 both}",
			".eva01-tail{transform-origin:203px 250px}",
			".eva01-root.is-berserk .eva01-tail{opacity:1;animation:eva01-tailsway 1.15s ease-in-out infinite alternate}",
			".eva01-root.is-berserk .eva01-fangs{opacity:.95}",
			".eva01-root.is-berserk .eva01-eyeslit{opacity:1;fill:#ffd700;filter:drop-shadow(0 0 7px #fff2a8)}",
			".eva01-root.is-berserk .eva01-eyevein{opacity:.9;fill:#ff2020}",
			".eva01-root.is-berserk .eva01-eye{opacity:.35}",
			".eva01-hunch{transform-origin:150px 317px}",
			".eva01-root.is-berserk .eva01-hunch{animation:eva01-hunch 1.25s ease-in-out infinite alternate}",
			"@keyframes eva01-hornrise{0%{transform:scaleY(.05)}100%{transform:scaleY(1)}}",
			"@keyframes eva01-tailsway{0%{transform:rotate(-7deg)}100%{transform:rotate(9deg)}}",
/* Image B stands the berserk body in a forward-leaning crouch (torso ~25 deg,
			   knees ~90 deg). A dedicated wrapper carries it so it never fights the shake,
			   roar, breathe or action transforms already bound to the other groups. */
			"@keyframes eva01-hunch{0%{transform:rotate(-2.4deg) translateY(4px) scale(1,.986)}100%{transform:rotate(-4.6deg) translateY(8px) scale(1.012,.968)}}",
/* A.T. field: three barrier rings igniting 180ms apart, edges lit. */
			".eva01-hex.h3{animation-delay:2.6s}",
			".eva01-root.is-act-atopen .eva01-hex.h2{animation:eva01-atHex 1.8s ease-out .18s 1 both}",
			".eva01-root.is-act-atopen .eva01-hex.h3{animation:eva01-atHex 1.8s ease-out .36s 1 both}",
			".eva01-root.is-berserk .eva01-eye{filter:drop-shadow(0 0 14px #ff2d1f) drop-shadow(0 0 5px #fff)}",
			/* --- T12 actions. Written for the sprite rig, so every one of them uses the
			   measured joints: fins pivot at their root (115.2,69.5 / 228.3,69), arms at
			   the shoulder line y166, legs at the hip line y241.6. Each follows
			   anticipation -> action -> settle, and the light parts (fins, cable) peak
			   LATER than the mass that drags them, which is what reads as weight. */
			/* finflare: sensor fins snap outboard, the skull lifts, the eyes flare. */
			".eva01-root.is-act-finflare .eva01-finL{animation:eva01-flareFinL 1.3s cubic-bezier(.2,1.5,.3,1) 1 both}",
			".eva01-root.is-act-finflare .eva01-finR{animation:eva01-flareFinR 1.3s cubic-bezier(.2,1.5,.3,1) 1 both}",
			".eva01-root.is-act-finflare .eva01-head{animation:eva01-flareHead 1.3s ease-out 1 both}",
			".eva01-root.is-act-finflare .eva01-eye{animation:eva01-flareEye 1.3s ease-out 1 both}",
			".eva01-root.is-act-finflare .eva01-pylonL{animation:eva01-flarePylL 1.3s ease-out 1 both}",
			".eva01-root.is-act-finflare .eva01-pylonR{animation:eva01-flarePylR 1.3s ease-out 1 both}",
			"@keyframes eva01-flareFinL{0%,100%{transform:rotate(0) translateX(0)}12%{transform:rotate(5deg) translateX(1px)}42%{transform:rotate(-24deg) translateX(-4px)}66%{transform:rotate(-17deg) translateX(-3px)}}",
			"@keyframes eva01-flareFinR{0%,100%{transform:rotate(0) translateX(0)}12%{transform:rotate(-5deg) translateX(-1px)}42%{transform:rotate(24deg) translateX(4px)}66%{transform:rotate(17deg) translateX(3px)}}",
			"@keyframes eva01-flareHead{0%,100%{transform:translateY(0) rotate(0)}10%{transform:translateY(1px) rotate(0)}38%{transform:translateY(-3px) rotate(0)}70%{transform:translateY(-1px) rotate(0)}}",
			"@keyframes eva01-flareEye{0%,100%{transform:scale(1)}34%{transform:scale(1.14)}60%{transform:scale(1.05)}}",
			"@keyframes eva01-flarePylL{0%,100%{transform:rotate(0)}40%{transform:rotate(-6deg)}}",
			"@keyframes eva01-flarePylR{0%,100%{transform:rotate(0)}40%{transform:rotate(6deg)}}",
			/* armcross: arms open a little first (anticipation), then lock across the core. */
			".eva01-root.is-act-armcross .eva01-armL{animation:eva01-crossArmL 1.4s cubic-bezier(.3,1.2,.4,1) 1 both}",
			".eva01-root.is-act-armcross .eva01-armR{animation:eva01-crossArmR 1.4s cubic-bezier(.3,1.2,.4,1) 1 both}",
			".eva01-root.is-act-armcross .eva01-chest{animation:eva01-crossChest 1.4s ease-in-out 1 both}",
			".eva01-root.is-act-armcross .eva01-head{animation:eva01-crossHead 1.4s ease-in-out 1 both}",
			"@keyframes eva01-crossArmL{0%,100%{transform:rotate(0)}15%{transform:rotate(13deg)}44%{transform:rotate(-41deg)}72%{transform:rotate(-37deg)}}",
			"@keyframes eva01-crossArmR{0%,100%{transform:rotate(0)}15%{transform:rotate(-13deg)}44%{transform:rotate(41deg)}72%{transform:rotate(37deg)}}",
			"@keyframes eva01-crossChest{0%,100%{transform:scale(1,1)}44%{transform:scale(1.02,.98)}}",
			"@keyframes eva01-crossHead{0%,100%{transform:rotate(0) translateY(0)}44%{transform:rotate(2deg) translateY(1px)}}",
			/* lookback: eyes lead, skull follows, fins lag, cable lags most. */
			".eva01-root.is-act-lookback .eva01-eye{animation:eva01-backEye 2s ease-in-out 1 both}",
			".eva01-root.is-act-lookback .eva01-head{animation:eva01-backHead 2s ease-in-out 1 both}",
			".eva01-root.is-act-lookback .eva01-finL{animation:eva01-backFinL 2s ease-in-out 1 both}",
			".eva01-root.is-act-lookback .eva01-finR{animation:eva01-backFinR 2s ease-in-out 1 both}",
			".eva01-root.is-act-lookback .eva01-cablewrap{animation:eva01-backCable 2s ease-in-out 1 both}",
			".eva01-root.is-act-lookback .eva01-chest{animation:eva01-backChest 2s ease-in-out 1 both}",
			"@keyframes eva01-backEye{0%,100%{transform:translateX(0)}10%{transform:translateX(-2.5px)}46%{transform:translateX(-3px)}70%{transform:translateX(-1px)}}",
			"@keyframes eva01-backHead{0%,100%{transform:rotate(0) translateX(0)}16%{transform:rotate(3deg) translateX(0)}44%{transform:rotate(-15deg) translateX(-2px)}68%{transform:rotate(-12deg) translateX(-2px)}}",
			"@keyframes eva01-backFinL{0%,100%{transform:rotate(0) translateX(0)}54%{transform:rotate(-9deg) translateX(-2px)}78%{transform:rotate(-4deg) translateX(-1px)}}",
			"@keyframes eva01-backFinR{0%,100%{transform:rotate(0) translateX(0)}54%{transform:rotate(9deg) translateX(2px)}78%{transform:rotate(4deg) translateX(1px)}}",
			"@keyframes eva01-backCable{0%,100%{transform:rotate(0)}58%{transform:rotate(-5deg)}82%{transform:rotate(-2deg)}}",
			"@keyframes eva01-backChest{0%,100%{transform:rotate(0)}46%{transform:rotate(-3deg)}}",
			/* cheer: crouch, launch, both arms up, land and settle. */
			".eva01-root.is-act-cheer .eva01-stage{animation:eva01-cheerBody 1.3s cubic-bezier(.25,1.4,.35,1) 1 both}",
			".eva01-root.is-act-cheer .eva01-armL{animation:eva01-cheerArmL 1.3s cubic-bezier(.25,1.4,.35,1) 1 both}",
			".eva01-root.is-act-cheer .eva01-armR{animation:eva01-cheerArmR 1.3s cubic-bezier(.25,1.4,.35,1) 1 both}",
			".eva01-root.is-act-cheer .eva01-head{animation:eva01-cheerHead 1.3s ease-out 1 both}",
			".eva01-root.is-act-cheer .eva01-eye{animation:eva01-cheerEye 1.3s ease-out 1 both}",
			".eva01-root.is-act-cheer .eva01-footL{animation:eva01-cheerFootL 1.3s ease-out 1 both}",
			".eva01-root.is-act-cheer .eva01-footR{animation:eva01-cheerFootR 1.3s ease-out 1 both}",
			"@keyframes eva01-cheerBody{0%,100%{transform:translateY(0) scale(1,1)}16%{transform:translateY(5px) scale(1.03,.96)}46%{transform:translateY(-13px) scale(.98,1.03)}74%{transform:translateY(2px) scale(1.02,.98)}}",
			"@keyframes eva01-cheerArmL{0%,100%{transform:rotate(0)}16%{transform:rotate(-11deg)}44%{transform:rotate(56deg)}70%{transform:rotate(48deg)}}",
			"@keyframes eva01-cheerArmR{0%,100%{transform:rotate(0)}16%{transform:rotate(11deg)}44%{transform:rotate(-56deg)}70%{transform:rotate(-48deg)}}",
			"@keyframes eva01-cheerHead{0%,100%{transform:translateY(0) rotate(0)}46%{transform:translateY(-2px) rotate(0)}72%{transform:translateY(1px) rotate(0)}}",
			"@keyframes eva01-cheerEye{0%,100%{transform:scale(1)}46%{transform:scale(1.16)}}",
			"@keyframes eva01-cheerFootL{0%,100%{transform:rotate(0)}46%{transform:rotate(-7deg)}}",
			"@keyframes eva01-cheerFootR{0%,100%{transform:rotate(0)}46%{transform:rotate(7deg)}}",
			/* --- T14 canon action set. Built on the sprite rig's measured joints, and on
			   two hand-authored vector props (the pallet rifle and the progressive
			   knife) that stay at opacity 0 until their own action runs, so the pet
			   never carries visible weapons at rest. Every keyframe returns to
			   identity at 0% and 100%. */
			".eva01-rifle,.eva01-knife,.eva01-flash,.eva01-hit,.eva01-lance{opacity:0;pointer-events:none}",
			/* atopen: A.T. field deployed - palms forward, field hexagon flares, the
			   body braces back against the pressure. */
			".eva01-root.is-act-atopen .eva01-armL{animation:eva01-atArmL 1.8s cubic-bezier(.25,1.2,.35,1) 1 both}",
			".eva01-root.is-act-atopen .eva01-armR{animation:eva01-atArmR 1.8s cubic-bezier(.25,1.2,.35,1) 1 both}",
			".eva01-root.is-act-atopen .eva01-stage{animation:eva01-atBody 1.8s ease-out 1 both}",
			".eva01-root.is-act-atopen .eva01-head{animation:eva01-atHead 1.8s ease-out 1 both}",
			".eva01-root.is-act-atopen .eva01-eye{animation:eva01-atEye 1.8s ease-out 1 both}",
			".eva01-root.is-act-atopen .eva01-hex{animation:eva01-atHex 1.8s ease-out 1 both;filter:drop-shadow(0 0 7px var(--eva-field))}",
			".eva01-root.is-act-atopen .eva01-finL{animation:eva01-atFinL 1.8s ease-out 1 both}",
			".eva01-root.is-act-atopen .eva01-finR{animation:eva01-atFinR 1.8s ease-out 1 both}",
			"@keyframes eva01-atArmL{0%,100%{transform:rotate(0)}18%{transform:rotate(14deg)}46%{transform:rotate(-34deg)}74%{transform:rotate(-29deg)}}",
			"@keyframes eva01-atArmR{0%,100%{transform:rotate(0)}18%{transform:rotate(-14deg)}46%{transform:rotate(34deg)}74%{transform:rotate(29deg)}}",
			"@keyframes eva01-atBody{0%,100%{transform:translateY(0) scale(1,1)}20%{transform:translateY(3px) scale(1.02,.98)}50%{transform:translateY(-2px) scale(.99,1.02)}}",
			"@keyframes eva01-atHead{0%,100%{transform:rotate(0) translateY(0)}46%{transform:rotate(0) translateY(-2px)}}",
			"@keyframes eva01-atEye{0%,100%{transform:scale(1)}40%{transform:scale(1.2)}70%{transform:scale(1.08)}}",
			"@keyframes eva01-atHex{0%,100%{opacity:0;transform:scale(1)}3%{opacity:.15;transform:scale(.74)}38%{opacity:1;transform:scale(1.04)}62%{opacity:.85;transform:scale(1)}88%{opacity:.2;transform:scale(1.1)}}",
			"@keyframes eva01-atFinL{0%,100%{transform:rotate(0) translateX(0)}44%{transform:rotate(-18deg) translateX(-3px)}}",
			"@keyframes eva01-atFinR{0%,100%{transform:rotate(0) translateX(0)}44%{transform:rotate(18deg) translateX(3px)}}",
			/* gunfire: pallet rifle shouldered, three rounds, muzzle flash and recoil. */
			".eva01-root.is-act-gunfire .eva01-rifle{animation:eva01-gunProp 2s linear 1 both}",
			".eva01-root.is-act-gunfire .eva01-flash{animation:eva01-gunFlash 2s linear 1 both}",
			".eva01-root.is-act-gunfire .eva01-armR{animation:eva01-gunArmR 2s ease-out 1 both}",
			".eva01-root.is-act-gunfire .eva01-armL{animation:eva01-gunArmL 2s ease-out 1 both}",
			".eva01-root.is-act-gunfire .eva01-stage{animation:eva01-gunBody 2s ease-out 1 both}",
			".eva01-root.is-act-gunfire .eva01-head{animation:eva01-gunHead 2s ease-out 1 both}",
			".eva01-root.is-act-gunfire .eva01-legR{animation:eva01-gunLegR 2s ease-out 1 both}",
			"@keyframes eva01-gunProp{0%{opacity:0}12%{opacity:1}88%{opacity:1}100%{opacity:0}}",
			"@keyframes eva01-gunFlash{0%,100%{opacity:0}11%{opacity:0}12%{opacity:1}15%{opacity:0}17.5%{opacity:1}20.5%{opacity:0}23%{opacity:1}26%{opacity:0}}",
			"@keyframes eva01-gunArmR{0%,100%{transform:rotate(0)}9%{transform:rotate(-24deg)}12%{transform:rotate(-19deg)}18%{transform:rotate(-16deg)}24%{transform:rotate(-14deg)}70%{transform:rotate(-21deg)}}",
			"@keyframes eva01-gunArmL{0%,100%{transform:rotate(0)}14%{transform:rotate(26deg)}80%{transform:rotate(24deg)}}",
			"@keyframes eva01-gunBody{0%,100%{transform:translateX(0) rotate(0)}12%{transform:translateX(5px) rotate(1.6deg)}15%{transform:translateX(0) rotate(0)}17.5%{transform:translateX(5px) rotate(1.6deg)}20.5%{transform:translateX(0) rotate(0)}23%{transform:translateX(5px) rotate(1.6deg)}28%{transform:translateX(0) rotate(0)}}",
			"@keyframes eva01-gunHead{0%,100%{transform:rotate(0) translateX(0)}18%{transform:rotate(-4deg) translateX(-2px)}70%{transform:rotate(-3deg) translateX(-2px)}}",
			"@keyframes eva01-gunLegR{0%,100%{transform:rotate(0)}20%{transform:rotate(7deg)}72%{transform:rotate(6deg)}}",
			/* knifedraw: shoulder pylon cracks open, hand takes the prog knife, blade
			   spools up to its vibration frequency, then one committed slash. */
			/* lance: the Spear comes up, the double helix spins, then one committed
			   thrust. The hit frame is 31% of 2000ms = 620ms and the sound layer that
			   carries the impact sits at delay 0.62 - same rule as the T14 gun frames. */
			".eva01-root.is-act-lance .eva01-lance{animation:eva01-lanceProp 2s linear 1 both}",
			".eva01-root.is-act-lance .eva01-lancetip{animation:eva01-lanceTip 2s ease-out 1 both}",
			".eva01-root.is-act-lance .eva01-armR{animation:eva01-lanceArm 2s cubic-bezier(.3,1.2,.4,1) 1 both}",
			".eva01-root.is-act-lance .eva01-stage{animation:eva01-lanceBody 2s cubic-bezier(.3,1.2,.4,1) 1 both}",
			".eva01-root.is-act-lance .eva01-head{animation:eva01-lanceHead 2s ease-out 1 both}",
			".eva01-root.is-act-lance .eva01-legR{animation:eva01-lanceLegR 2s ease-out 1 both}",
			"@keyframes eva01-lanceProp{0%,100%{opacity:0}8%{opacity:1}92%{opacity:1}}",
			"@keyframes eva01-lanceTip{0%,100%{opacity:.75}18%{opacity:.4}31%{opacity:1}44%{opacity:.6}}",
			"@keyframes eva01-lanceArm{0%,100%{transform:rotate(0)}14%{transform:rotate(-26deg)}31%{transform:rotate(9deg)}52%{transform:rotate(2deg)}78%{transform:rotate(-6deg)}}",
			"@keyframes eva01-lanceBody{0%,100%{transform:translateX(0) rotate(0)}16%{transform:translateX(-5px) rotate(-2deg)}31%{transform:translateX(11px) rotate(3deg)}50%{transform:translateX(4px) rotate(1deg)}76%{transform:translateX(-2px) rotate(0)}}",
			"@keyframes eva01-lanceHead{0%,100%{transform:rotate(0) translateX(0)}18%{transform:rotate(-5deg) translateX(-2px)}31%{transform:rotate(4deg) translateX(3px)}70%{transform:rotate(2deg) translateX(1px)}}",
			"@keyframes eva01-lanceLegR{0%,100%{transform:rotate(0)}20%{transform:rotate(-5deg)}31%{transform:rotate(10deg)}68%{transform:rotate(6deg)}}",
			".eva01-root.is-act-knifedraw .eva01-knife{animation:eva01-knifeProp 1.7s linear 1 both}",
			".eva01-root.is-act-knifedraw .eva01-pylonR{animation:eva01-knifePyl 1.7s ease-out 1 both}",
			".eva01-root.is-act-knifedraw .eva01-armR{animation:eva01-knifeArm 1.7s cubic-bezier(.3,1.3,.4,1) 1 both}",
			".eva01-root.is-act-knifedraw .eva01-head{animation:eva01-knifeHead 1.7s ease-out 1 both}",
			".eva01-root.is-act-knifedraw .eva01-stage{animation:eva01-knifeBody 1.7s ease-out 1 both}",
			".eva01-root.is-act-knifedraw .eva01-eye{animation:eva01-knifeEye 1.7s ease-out 1 both}",
			"@keyframes eva01-knifeProp{0%{opacity:0}26%{opacity:1}100%{opacity:0}}",
			"@keyframes eva01-knifePyl{0%,100%{transform:rotate(0) translateY(0)}22%{transform:rotate(13deg) translateY(-2px)}58%{transform:rotate(9deg) translateY(-1px)}}",
			"@keyframes eva01-knifeArm{0%,100%{transform:rotate(0)}24%{transform:rotate(-46deg)}46%{transform:rotate(-38deg)}68%{transform:rotate(28deg)}84%{transform:rotate(6deg)}}",
			"@keyframes eva01-knifeHead{0%,100%{transform:rotate(0)}30%{transform:rotate(6deg)}66%{transform:rotate(-7deg)}}",
			"@keyframes eva01-knifeBody{0%,100%{transform:rotate(0) translateX(0)}30%{transform:rotate(-2deg) translateX(-2px)}68%{transform:rotate(3deg) translateX(4px)}}",
			"@keyframes eva01-knifeEye{0%,100%{transform:scale(1)}66%{transform:scale(1.12)}}",
			/* sortie: the launch elevator. Deep load, violent vertical shot with the
			   stretch on the way up, then a heavy two-stage landing. */
			".eva01-root.is-act-sortie .eva01-stage{animation:eva01-sortieBody 1.6s cubic-bezier(.2,1.5,.3,1) 1 both}",
			".eva01-root.is-act-sortie .eva01-legL{animation:eva01-sortieLegL 1.6s ease-out 1 both}",
			".eva01-root.is-act-sortie .eva01-legR{animation:eva01-sortieLegR 1.6s ease-out 1 both}",
			".eva01-root.is-act-sortie .eva01-armL{animation:eva01-sortieArmL 1.6s ease-out 1 both}",
			".eva01-root.is-act-sortie .eva01-armR{animation:eva01-sortieArmR 1.6s ease-out 1 both}",
			".eva01-root.is-act-sortie .eva01-cablewrap{animation:eva01-sortieCable 1.6s ease-out 1 both}",
			".eva01-root.is-act-sortie .eva01-head{animation:eva01-sortieHead 1.6s ease-out 1 both}",
			"@keyframes eva01-sortieBody{0%,100%{transform:translateY(0) scale(1,1)}18%{transform:translateY(9px) scale(1.06,.9)}42%{transform:translateY(-26px) scale(.93,1.09)}64%{transform:translateY(-6px) scale(1,1)}80%{transform:translateY(4px) scale(1.04,.95)}}",
			"@keyframes eva01-sortieLegL{0%,100%{transform:rotate(0)}18%{transform:rotate(-11deg)}42%{transform:rotate(4deg)}}",
			"@keyframes eva01-sortieLegR{0%,100%{transform:rotate(0)}18%{transform:rotate(11deg)}42%{transform:rotate(-4deg)}}",
			"@keyframes eva01-sortieArmL{0%,100%{transform:rotate(0)}42%{transform:rotate(22deg)}70%{transform:rotate(-8deg)}}",
			"@keyframes eva01-sortieArmR{0%,100%{transform:rotate(0)}42%{transform:rotate(-22deg)}70%{transform:rotate(8deg)}}",
			"@keyframes eva01-sortieCable{0%,100%{transform:rotate(0)}48%{transform:rotate(-13deg)}76%{transform:rotate(5deg)}}",
			"@keyframes eva01-sortieHead{0%,100%{transform:translateY(0) rotate(0)}18%{transform:translateY(2px) rotate(0)}46%{transform:translateY(-3px) rotate(0)}}",
			/* beatdown: four alternating hammer blows on a downed Angel, with the hip
			   twist leading each punch and impact sparks on contact. */
			".eva01-root.is-act-beatdown .eva01-armL{animation:eva01-beatArmL 2.2s ease-in-out 1 both}",
			".eva01-root.is-act-beatdown .eva01-armR{animation:eva01-beatArmR 2.2s ease-in-out 1 both}",
			".eva01-root.is-act-beatdown .eva01-stage{animation:eva01-beatBody 2.2s ease-in-out 1 both}",
			".eva01-root.is-act-beatdown .eva01-head{animation:eva01-beatHead 2.2s ease-in-out 1 both}",
			".eva01-root.is-act-beatdown .eva01-hit{animation:eva01-beatHit 2.2s linear 1 both}",
			".eva01-root.is-act-beatdown .eva01-chest{animation:eva01-beatChest 2.2s ease-in-out 1 both}",
			"@keyframes eva01-beatArmL{0%,100%{transform:rotate(0)}10%{transform:rotate(-38deg)}20%{transform:rotate(64deg)}35%{transform:rotate(-30deg)}50%{transform:rotate(60deg)}70%{transform:rotate(-24deg)}82%{transform:rotate(52deg)}}",
			"@keyframes eva01-beatArmR{0%,100%{transform:rotate(0)}18%{transform:rotate(30deg)}30%{transform:rotate(-62deg)}45%{transform:rotate(26deg)}60%{transform:rotate(-58deg)}78%{transform:rotate(20deg)}90%{transform:rotate(-48deg)}}",
			"@keyframes eva01-beatBody{0%,100%{transform:rotate(0) translateY(0)}20%{transform:rotate(-4deg) translateY(3px)}30%{transform:rotate(4deg) translateY(3px)}50%{transform:rotate(-4deg) translateY(4px)}60%{transform:rotate(4deg) translateY(4px)}82%{transform:rotate(-3deg) translateY(3px)}90%{transform:rotate(3deg) translateY(3px)}}",
			"@keyframes eva01-beatHead{0%,100%{transform:rotate(0) translateY(0)}20%{transform:rotate(3deg) translateY(2px)}50%{transform:rotate(-3deg) translateY(2px)}82%{transform:rotate(2deg) translateY(2px)}}",
			"@keyframes eva01-beatHit{0%,100%{opacity:0;transform:scale(1)}18%{opacity:0;transform:scale(.6)}21%{opacity:1;transform:scale(1.15)}26%{opacity:0;transform:scale(.6)}49%{opacity:0;transform:scale(.6)}51%{opacity:1;transform:scale(1.05)}56%{opacity:0;transform:scale(.6)}81%{opacity:0;transform:scale(.6)}83%{opacity:1;transform:scale(1.1)}88%{opacity:0;transform:scale(.6)}}",
			"@keyframes eva01-beatChest{0%,100%{transform:scale(1,1)}20%{transform:scale(1.03,.97)}50%{transform:scale(1.03,.97)}82%{transform:scale(1.02,.98)}}",
		].join("\n");
		const PLUGIN_ID = "@dsh-external/dsh-client-ui-eva-unit01";
		const CSS_TAG_ID = PLUGIN_ID + "/eva-unit01.css";
		/**
		 * Insert the package stylesheet once per document.
		 * @returns a disposer that removes the tag this call owns.
		 */
		function insertStyles() {
			if (typeof document === "undefined") return () => {};
			const selector = "style[data-plugin-css=" + JSON.stringify(CSS_TAG_ID) + "]";
			if (document.querySelector(selector) !== null) return () => {};
			const tag = document.createElement("style");
			tag.dataset.plugin = PLUGIN_ID;
			tag.dataset.pluginCss = CSS_TAG_ID;
			tag.textContent = CSS;
			document.head.appendChild(tag);
			return () => {
				tag.remove();
			};
		}
		//#endregion

		//#region copy
		/** Spoken lines per mood; the tap and the ambient timer both draw from the active pool. */
		const LINES = {
			idle: [
				"……我不能逃避。",
				"初号机待机中。",
				"第三新东京市，一切正常。",
				"AT 力场维持中。",
				"脉冲、注入。全部回路开开。",
				"活下去的理由，我自己找。",
				"接触完成，使徒未确认。",
				"笨蛋！快下命令！",
				"LCL 浓度正常。很安静。",
				"双击我，让你见识 400% 的同步率。",
				"没有任务的时候，我就看着你。",
				"人补完计划……算了，不提也好。",
				"把我拖到屏幕另一边，我会转过来。"
			],
			active: [
				"同步率上升中。",
				"初号机，出击！",
				"目标确认，展开 AT 力场。",
				"正在作业。别拔我的线。",
				"神经连接良好，气味不错。",
				"全功率输出，推进中。",
				"交给我，你坐着就好。"
			],
			pending: [
				"初号机待命，等你下令。",
				"驾驶员，需要授权。",
				"指令未下达。我在等。",
				"你不回答，我就不动。",
				"确认一下，然后我们继续。"
			],
			berserk: [
				"■ 暴走 ■  吼————！！",
				"■ 控制丢失 ■ 同步率 400%",
				"■ 暴走开始 ■ 内部电源切换"
			],
			tool: [
				"作业中，别碰控制杆。",
				"目标锁定，正在处理。",
				"武器展开，输出稳定。",
				"MAGI 协助中，稍等。",
				"手上有活，等我一下。"
			],
			/* Task-complete pool: the entry beat is a salute, so the lines are reports. */
			done: [
				"作业完成。同步率回落。",
				"目标沉默。使徒反应消失。",
				"任务结束——回收准备。",
				"作业完了。等待下一道指令。",
				"全弹命中。此机体无损伤。"
			],
			alert: [
				"■ 警报 ■ 使徒接近！",
				"血型 青 —— 确认为使徒。",
				"作业失败。装甲受损。",
				"报告：回路异常，请求指示。",
				"同步率下降！我撑不住了……"
			]
		};
		/**
		 * Discrete one-shot actions — the layer the pet was missing. The mood loops
		 * (bob / sway / breathe) never stop, but on their own they read as "idle
		 * hum"; these are the beats a bystander actually notices.
		 *
		 * ms     playback length, must match the CSS animation duration.
		 * pri    preemption rank. A running action refuses anything with a lower or
		 *        equal rank, which is what keeps two actions off one transform.
		 *        Overall ordering: berserk/charge (5) > shiver (4) > mood reactions
		 *        (3) > greetings (2) > ambient idle breaks (1) > mood loops.
		 * moods  gate: null means "any mood", otherwise the mood must be listed, so
		 *        the pet never salutes mid-alarm.
		 * idle   idle-break weight; 0 keeps it out of the ambient pool.
		 * sound  `sfx()` kind fired on start; null stays silent.
		 */
		const ACTIONS = {
			wave: { ms: 1150, pri: 2, moods: ["idle", "active", "pending", "tool"], idle: 3, sound: "wave" },
			nod: { ms: 780, pri: 2, moods: ["idle", "active", "pending", "tool"], idle: 2, sound: "nod" },
			deny: { ms: 760, pri: 3, moods: null, idle: 0, sound: "deny" },
			look: { ms: 2400, pri: 1, moods: ["idle", "pending"], idle: 4, sound: "look" },
			stretch: { ms: 1700, pri: 1, moods: ["idle"], idle: 3, sound: "stretch" },
			hop: { ms: 900, pri: 2, moods: ["idle", "active", "tool"], idle: 3, sound: "hop" },
			walk: { ms: 1100, pri: 1, moods: ["idle", "active"], idle: 2, sound: "step" },
			stomp: { ms: 840, pri: 3, moods: ["active", "tool", "berserk"], idle: 0, sound: "stomp" },
			charge: { ms: 1500, pri: 5, moods: null, idle: 0, sound: "charge" },
			roar: { ms: 1600, pri: 5, moods: ["berserk"], idle: 0, sound: "roar" },
			salute: { ms: 1250, pri: 2, moods: ["idle", "active"], idle: 1, sound: "salute" },
			shiver: { ms: 900, pri: 4, moods: null, idle: 0, sound: null },
			/* T7 additions. `sound` may only name a kind that exists in SFX today —
			   an action pointing at an unimplemented kind is a silent action and the
			   audio suite fails on it. Where T8 is adding a purpose-built kind the
			   target name is written next to the interim one it stands in for. */
			slash: { ms: 1050, pri: 4, moods: ["active", "tool", "berserk"], idle: 0, sound: "prog" },
			unbind: { ms: 1400, pri: 5, moods: ["berserk"], idle: 0, sound: "jaw" },
			guard: { ms: 1200, pri: 4, moods: null, idle: 0, sound: "atfield" },
			/* `battery` is the countdown warning and stays on the alert branch's periodic
			   trigger. `lifeless` (the 1.01s spin-down whose last tick is a dead 240Hz)
			   is the closer fit for an 1800ms shutdown action, so that is what this plays
			   - captain adopted the sfx member's T8 objection in T11. */
			shutdown: { ms: 1800, pri: 5, moods: null, idle: 0, sound: "lifeless" },
			turn: { ms: 900, pri: 2, moods: ["idle", "active"], idle: 2, sound: "pivot" },
			crouch: { ms: 1250, pri: 2, moods: ["idle", "tool"], idle: 2, sound: "crouch" },
			scan: { ms: 2200, pri: 1, moods: ["idle", "pending"], idle: 3, sound: "look" },
			tapcore: { ms: 1150, pri: 2, moods: ["idle", "active", "tool"], idle: 1, sound: "poke" },
			tiptoe: { ms: 1400, pri: 1, moods: ["idle"], idle: 2, sound: "tiptoe" },
			rebound: { ms: 800, pri: 3, moods: ["active", "tool", "alert", "berserk"], idle: 0, sound: "thud" },
			/* T12: four beats built on the sprite rig. finflare and lookback are the
			   noticed-something pair, armcross is a rest pose, cheer is the reward beat
			   fired when a job completes. */
			finflare: { ms: 1300, pri: 3, moods: ["idle", "pending", "active", "tool"], idle: 2, sound: "plate" },
			armcross: { ms: 1400, pri: 2, moods: ["idle", "active", "tool"], idle: 2, sound: "latch" },
			lookback: { ms: 2000, pri: 1, moods: ["idle", "pending"], idle: 3, sound: "pivot" },
			cheer: { ms: 1300, pri: 2, moods: ["idle", "active"], idle: 1, sound: "comms" },
			/* T14 canon beats. atopen/beatdown are the berserk chain tail, gunfire and
			   knifedraw answer an Angel (ALERT), sortie is the launch on job start. */
			atopen: { ms: 1800, pri: 4, moods: ["idle", "active", "tool", "alert", "berserk"], idle: 0, sound: "atfield" },
			gunfire: { ms: 2000, pri: 4, moods: ["alert", "berserk", "active", "tool"], idle: 0, sound: "rifle" },
			knifedraw: { ms: 1700, pri: 4, moods: ["alert", "berserk", "active", "tool"], idle: 0, sound: "deploy" },
			/* T19: the Spear of Longinus. Priority 5 like the berserk beats - EvaWiki
			   calls it the artifact that penetrates ANY A.T. Field, so nothing routine
			   gets to interrupt it. */
			lance: { ms: 2000, pri: 5, moods: ["alert", "berserk", "active", "tool"], idle: 0, sound: "spear" },
			sortie: { ms: 1600, pri: 3, moods: ["idle", "active", "tool"], idle: 1, sound: "launch" },
			beatdown: { ms: 2200, pri: 4, moods: ["alert", "berserk"], idle: 0, sound: "punch" }
		};
		/** Action names in a stable order; also the public list on `window.__eva01`. */
		const ACTION_NAMES = Object.keys(ACTIONS);
		/** Weighted ambient pool for the current mood, respecting each gate. */
		function idlePool(mood) {
			const pool = [];
			for (let i = 0; i < ACTION_NAMES.length; i += 1) {
				const name = ACTION_NAMES[i];
				const def = ACTIONS[name];
				if (def.idle <= 0) continue;
				if (def.moods !== null && def.moods.indexOf(mood) < 0) continue;
				for (let n = 0; n < def.idle; n += 1) pool.push(name);
			}
			return pool;
		}
		/** Pick one random line from a pool. */
		function pick(pool) {
			return pool[Math.floor(Math.random() * pool.length)];
		}
		//#endregion

		//#region drawing helpers
		/** createElement shorthand: variadic children without JSX. */
		function el(type, props) {
			const args = [type, props];
			for (let i = 2; i < arguments.length; i += 1) args.push(arguments[i]);
			return react.createElement.apply(null, args);
		}
		/** Shared vinyl-toy outline for every armour plate: near-black, heavy, round. */
		const OUTLINE = "#070709";
		/**
		 * One armour plate: filled path with the shared outline. The stroke is wide
		 * on purpose — the Funko reference reads as flat colour inside a thick,
		 * uniformly round black contour.
		 * @param d - SVG path data.
		 * @param fill - paint or gradient reference.
		 * @param extra - optional attribute overrides.
		 */
		function part(d, fill, extra) {
			const props = {
				d: d,
				fill: fill,
				stroke: OUTLINE,
				strokeWidth: 3,
				strokeLinejoin: "round",
				strokeLinecap: "round"
			};
			if (extra !== undefined) Object.assign(props, extra);
			return el("path", props);
		}
		/** Cel shadow wash: unstroked dark overlay that reads as a form shadow. */
		function shade(d, o) {
			return el("path", { d: d, fill: "#160c22", opacity: o === undefined ? 0.34 : o });
		}
		/** Rim light: unstroked pale overlay along an edge the key light hits. */
		function lite(d, o) {
			return el("path", { d: d, fill: "#e9dcff", opacity: o === undefined ? 0.2 : o });
		}
		/** Panel seam: hairline groove between two plates of the same colour. */
		function seam(d, w, c) {
			return el("path", {
				d: d,
				stroke: c === undefined ? "#2d1c46" : c,
				strokeWidth: w === undefined ? 1.2 : w,
				strokeLinecap: "round",
				fill: "none",
				opacity: 0.8
			});
		}
		/**
		 * Tapered, slightly bowed limb segment between two joints. Keeps every limb
		 * organically curved and guaranteed to connect, instead of hand-typed
		 * trapezoids that read as flat vector clip-art.
		 * @param x1 - start joint x.
		 * @param y1 - start joint y.
		 * @param w1 - width at the start joint.
		 * @param x2 - end joint x.
		 * @param y2 - end joint y.
		 * @param w2 - width at the end joint.
		 * @param bow - outward bulge of the muscle side (negative bows the other way).
		 * @returns SVG path data for a closed limb segment.
		 */
		function seg(x1, y1, w1, x2, y2, w2, bow) {
			const dx = x2 - x1;
			const dy = y2 - y1;
			const len = Math.sqrt(dx * dx + dy * dy) || 1;
			const nx = -dy / len;
			const ny = dx / len;
			const b = bow === undefined ? 2.5 : bow;
			const mx = (x1 + x2) / 2;
			const my = (y1 + y2) / 2;
			const half = (w1 + w2) / 4;
			const n = function (v) {
				return Math.round(v * 10) / 10;
			};
			const p = function (x, y, s, extra) {
				return n(x + nx * (s + (extra || 0))) + "," + n(y + ny * (s + (extra || 0)));
			};
			return "M" + p(x1, y1, w1 / 2) +
				" Q" + p(mx, my, half + b) + " " + p(x2, y2, w2 / 2) +
				" L" + p(x2, y2, -w2 / 2) +
				" Q" + p(mx, my, -(half + b * 0.35)) + " " + p(x1, y1, -w1 / 2) +
				" Z";
		}
		/**
		 * One chunky outlined digit: a capsule drawn as a fat contour stroke with a
		 * flat fill stroke on top. Used for fingers and thumbs, where a filled
		 * outline path this narrow would be swallowed by the contour itself.
		 * @param x1 - knuckle x (hidden under the palm).
		 * @param y1 - knuckle y.
		 * @param x2 - fingertip x.
		 * @param y2 - fingertip y.
		 * @param w - visible thickness of the digit.
		 * @param fill - paint or gradient reference.
		 * @returns a group of two stroked paths.
		 */
		function digit(x1, y1, x2, y2, w, fill) {
			const d = "M" + x1 + "," + y1 + " L" + x2 + "," + y2;
			return el(
				"g",
				null,
				el("path", { d: d, stroke: OUTLINE, strokeWidth: w + 5, strokeLinecap: "round", fill: "none" }),
				el("path", { d: d, stroke: fill, strokeWidth: w, strokeLinecap: "round", fill: "none" })
			);
		}
		/**
		 * Body palette sampled off the reference photos (see REFERENCE-SPEC.md):
		 * the vinyl purple is far less saturated than a "cartoon purple" —
		 * head dome #5e369c, torso #60379f, legs #513085, shoulder pylons
		 * #4b2c7e with an #afa6c2 top-edge highlight. Gradients stay shallow
		 * (flat colour is the target; the wash only keeps the underside of a
		 * limb from reading as paper). `pn` is the near/lit side (torso value),
		 * `pp` the far/shaded side (leg value), `pl` the head dome, `pd` the
		 * recessed plates, `ps` the shoulder armour.
		 */
		const DEFS = el(
			"defs",
			null,
			el(
				"linearGradient",
				{ id: "eva01-pp", x1: "0.25", y1: "0", x2: "0.7", y2: "1" },
				el("stop", { offset: "0%", stopColor: "#5b3d80" }),
				el("stop", { offset: "50%", stopColor: "#513085" }),
				el("stop", { offset: "100%", stopColor: "#2d1c46" })
			),
			el(
				"linearGradient",
				{ id: "eva01-pn", x1: "0.25", y1: "0", x2: "0.7", y2: "1" },
				el("stop", { offset: "0%", stopColor: "#7e63a9" }),
				el("stop", { offset: "50%", stopColor: "#60379f" }),
				el("stop", { offset: "100%", stopColor: "#502c8a" })
			),
			el(
				"linearGradient",
				{ id: "eva01-pl", x1: "0.25", y1: "0", x2: "0.7", y2: "1" },
				el("stop", { offset: "0%", stopColor: "#836caa" }),
				el("stop", { offset: "50%", stopColor: "#5e369c" }),
				el("stop", { offset: "100%", stopColor: "#4d2b83" })
			),
			el(
				"linearGradient",
				{ id: "eva01-pd", x1: "0.15", y1: "0", x2: "0.85", y2: "1" },
				el("stop", { offset: "0%", stopColor: "#4b2c7e" }),
				el("stop", { offset: "60%", stopColor: "#2d1c46" }),
				el("stop", { offset: "100%", stopColor: "#261a3c" })
			),
			el(
				"linearGradient",
				{ id: "eva01-ps", x1: "0.3", y1: "0", x2: "0.6", y2: "1" },
				el("stop", { offset: "0%", stopColor: "#afa6c2" }),
				el("stop", { offset: "11%", stopColor: "#4b2c7e" }),
				el("stop", { offset: "100%", stopColor: "#472878" })
			),
			el(
				"linearGradient",
				{ id: "eva01-gg", x1: "0.15", y1: "0", x2: "0.85", y2: "1" },
				el("stop", { offset: "0%", stopColor: "#9ae86e" }),
				el("stop", { offset: "55%", stopColor: "#4cbb4a" }),
				el("stop", { offset: "100%", stopColor: "#217a30" })
			),
			el(
				"linearGradient",
				{ id: "eva01-gd", x1: "0.15", y1: "0", x2: "0.85", y2: "1" },
				el("stop", { offset: "0%", stopColor: "#77cc55" }),
				el("stop", { offset: "55%", stopColor: "#369a38" }),
				el("stop", { offset: "100%", stopColor: "#1a5c26" })
			),
			el(
				"linearGradient",
				{ id: "eva01-yl", x1: "0.15", y1: "0", x2: "0.85", y2: "1" },
				el("stop", { offset: "0%", stopColor: "#e6c159" }),
				el("stop", { offset: "55%", stopColor: "#bd7e25" }),
				el("stop", { offset: "100%", stopColor: "#7a4e17" })
			),
			el(
				"linearGradient",
				{ id: "eva01-sv", x1: "0.15", y1: "0", x2: "0.85", y2: "1" },
				el("stop", { offset: "0%", stopColor: "#a5b0b6" }),
				el("stop", { offset: "55%", stopColor: "#99a4aa" }),
				el("stop", { offset: "100%", stopColor: "#767f84" })
			),
			el(
				"linearGradient",
				{ id: "eva01-blk", x1: "0.2", y1: "0", x2: "0.8", y2: "1" },
				el("stop", { offset: "0%", stopColor: "#281a3c" }),
				el("stop", { offset: "60%", stopColor: "#150c22" }),
				el("stop", { offset: "100%", stopColor: "#07040e" })
			),
			el(
				"radialGradient",
				{ id: "eva01-core", cx: ".36", cy: ".3", r: ".78" },
				el("stop", { offset: "0%", stopColor: "#88e558" }),
				el("stop", { offset: "40%", stopColor: "#74d648" }),
				el("stop", { offset: "100%", stopColor: "#669060" })
			),
			el(
				"radialGradient",
				{ id: "eva01-vent", cx: ".4", cy: ".3", r: ".85" },
				el("stop", { offset: "0%", stopColor: "#669060" }),
				el("stop", { offset: "55%", stopColor: "#2a4426" }),
				el("stop", { offset: "100%", stopColor: "#0d1a0c" })
			)
		);
		//#endregion

		//#region audio
		/* Every effect is synthesized live: oscillators plus one shared white-noise
		   buffer through a biquad, so the plugin ships no audio assets at all. The
		   whole layer lives at module scope (not inside the component) so
		   `tests/audio.mjs` can drive `playSfx` with a fake AudioContext. */

		/** Peak linear gain any single layer may request; higher values are clamped. */
		const GAIN_CAP = 0.12;
		/** Master bus gain: keeps the loudest kind (`roar`, 0.24 summed) under 0.18 out. */
		const BUS_GAIN = 0.75;
		/** Minimum seconds between two plays of the same kind; absent = not throttled. */
		const THROTTLE = {
			blip: 0.09,
			poke: 0.12,
			step: 0.14,
			spark: 0.15,
			nod: 0.2,
			deny: 0.2,
			look: 0.2,
			/* T8 additions keep this table's ascending order. Rule of thumb: a gap
			   just under the action's own duration, so a re-triggered action is
			   audible again but a mashed one cannot stack. */
			tiptoe: 0.3,
			pivot: 0.35,
			servo: 0.4,
			atburst: 0.4,
			prog: 0.5,
			crouch: 0.6,
			count: 0.7,
			magi: 0.7,
			umbilical: 0.8,
			jaw: 0.9,
			unplug: 0.9,
			battery: 1,
			sync: 1.2,
			/* One notification per gesture: a state that flaps must not machine-gun. */
			punch: 0.18,
			plugsuit: 0.5,
			latch: 0.25,
			deploy: 0.6,
			spear: 1.4,
			rifle: 0.9,
			launch: 1.6,
			plate: 0.45,
			comms: 0.5,
			authreq: 1.5,
			taskdone: 1.5,
			pulse: 1.4,
			lifeless: 2,
			lcl: 3,
			s2: 6,
			hum: 45,
			/* T21: four kinds shipped unthrottled because their synth recipes are
			   short. Once a user drops real files in ~/.dsh/eva01-audio these are
			   exactly the slots that get LONG samples (alert 5.3s, berserk 4.9s),
			   and an unthrottled long sample stacks copies of itself. The gap here
			   follows the table's rule of thumb - just under the synth span - while
			   `box.sampleGap` raises it to the file's own length when a sample is
			   in play, so neither layer can machine-gun. */
			up: 0.12,
			atfield: 0.7,
			alarm: 0.5,
			roar: 1.1
		};
		/**
		 * Every effect as data, so one player covers all of them and the test can
		 * walk the table. A layer is one of:
		 *   ["t", f0, f1, dur, wave, gain, delay, attack?]                  oscillator
		 *   ["n", dur, filterType, freq, q, gain, delay, freqTo?]           filtered noise
		 * Seconds and hertz. `gain` is that layer's peak (linear, pre-bus).
		 */
		const SFX = {
			/* shipped before the action system; parameters unchanged, noise added to thud */
			blip: [["t", 720, 980, 0.06, "square", 0.05, 0], ["t", 1220, 1220, 0.05, "square", 0.03, 0.07]],
			/* T12 notification pair. Both are NERV console cues rather than machine
			   noises: the pet has to be able to tell you "a human decision is missing"
			   and "the job is done" from across the room, so they are the only two kinds
			   built from musical intervals instead of noise. */
			/* Authorisation required: G6->C7 rising fourth, asked twice like the bridge
			   prompt that keeps repeating until an operator answers, then a G5 tail so it
			   ends on a question rather than a full stop. */
			authreq: [["t", 1568, 1568, 0.09, "square", 0.045, 0], ["t", 2093, 2093, 0.09, "square", 0.035, 0.11],
				["t", 1568, 1568, 0.09, "square", 0.04, 0.34], ["t", 2093, 2093, 0.09, "square", 0.03, 0.45],
				["n", 0.03, "bandpass", 2600, 5, 0.014, 0], ["t", 784, 784, 0.16, "triangle", 0.02, 0.56]],
			/* Task complete: C6-G5-C5 descending cadence with a soft octave bell over the
			   last note - a resolution, the opposite gesture of authreq. */
			/* T12 mechanical trio for the new actions. Layer order follows the rules in
			   SFX_RESEARCH.md (transient then body then tail); no fresh web source was
			   reachable this round, so these are acoustic derivations, not citations. */
			/* T14 canon set. Shapes follow what the show puts on screen: the pallet gun
			   is a slow heavy cannon (three spaced thumps, not a rattle), the launch is
			   a rising rail rumble, punches are dull mass impacts, and the prog knife
			   ends on two detuned tones whose beat frequency IS the blade vibration. */
			plugsuit: [["n", 0.22, "bandpass", 1500, 1.2, 0.045, 0, 700],
				["n", 0.09, "highpass", 3800, 0.7, 0.03, 0.02],
				["n", 0.13, "bandpass", 2600, 3, 0.025, 0.12, 1400]],
			/* T16 rifle, retimed against the canon design source: EvaWiki gives the
			   pallet gun as "Type MM-99 Evangelion Large Caliber Rifle", a giant
			   AUTOMATIC rifle resembling the Steyr ACR, whose ammunition is flechette
			   (steel darts, not bullets) - wiki.evageeks.org/Evangelion_Ranged_Weapons.
			   An assault rifle burst is not a 280ms artillery cadence, and a flechette
			   muzzle event is shorter and sharper than a shell: shot spacing 280 -> 110ms
			   (~545rpm, still slow for the mass of a 40m weapon), body 0.12 -> 0.09s, and
			   every round now carries its own 5.2kHz dart transient instead of one 4.2kHz
			   crack on the first shot only. The low 90->45Hz body stays: "Large Caliber"
			   is canon too. Acoustic mapping is still a derivation - the SOURCE is the
			   weapon design, not a production recording. */
			rifle: [["t", 90, 45, 0.09, "square", 0.075, 0.24], ["n", 0.05, "lowpass", 300, 0.9, 0.05, 0.24],
				["n", 0.02, "highpass", 5200, 0.8, 0.026, 0.24],
				["t", 90, 45, 0.09, "square", 0.07, 0.35], ["n", 0.05, "lowpass", 300, 0.9, 0.045, 0.35],
				["n", 0.02, "highpass", 5200, 0.8, 0.024, 0.35],
				["t", 90, 45, 0.09, "square", 0.065, 0.46], ["n", 0.05, "lowpass", 300, 0.9, 0.04, 0.46],
				["n", 0.02, "highpass", 5200, 0.8, 0.022, 0.46]],
			launch: [["t", 40, 120, 0.9, "sine", 0.08, 0, 0.2], ["n", 0.85, "lowpass", 600, 1.2, 0.05, 0, 1800],
				["t", 180, 90, 0.2, "square", 0.03, 0.05], ["n", 0.25, "highpass", 2500, 0.7, 0.025, 0.6]],
			punch: [["t", 130, 50, 0.16, "sine", 0.085, 0.44], ["n", 0.05, "lowpass", 420, 1, 0.045, 0.44],
				["n", 0.02, "highpass", 5000, 0.8, 0.02, 0.44],
				["t", 125, 48, 0.16, "sine", 0.08, 1.1], ["n", 0.05, "lowpass", 420, 1, 0.042, 1.1],
				["t", 120, 46, 0.16, "sine", 0.075, 1.804], ["n", 0.05, "lowpass", 420, 1, 0.04, 1.804]],
			deploy: [["n", 0.015, "highpass", 5000, 0.8, 0.05, 0], ["t", 300, 1200, 0.18, "sawtooth", 0.03, 0.02],
				["t", 3200, 3200, 0.25, "sine", 0.02, 0.2], ["t", 3214, 3214, 0.25, "sine", 0.018, 0.2]],
			/* spear (T19): lock, then the double helix as a close-interval pair (1180 vs
			   1194Hz = 14Hz beat, the same trick `deploy` uses for the blade), a low
			   whoosh for the mass of an Eva-scale shaft, and the pierce at 0.62 - the
			   31% thrust frame of the 2000ms action. Canon here is the OBJECT (red
			   bident, double-helical); the acoustics remain a derivation. */
			spear: [["n", 0.02, "highpass", 5400, 0.8, 0.03, 0],
				["t", 1180, 1180, 0.5, "sine", 0.02, 0.02], ["t", 1194, 1194, 0.5, "sine", 0.018, 0.02],
				["n", 0.34, "lowpass", 900, 1.1, 0.032, 0.16, 2100],
				["t", 150, 55, 0.18, "sine", 0.075, 0.62], ["n", 0.05, "lowpass", 400, 1, 0.045, 0.62],
				["n", 0.02, "highpass", 4800, 0.8, 0.025, 0.62],
				["t", 300, 210, 0.42, "triangle", 0.022, 0.8]],
			latch: [["n", 0.012, "highpass", 5200, 0.8, 0.055, 0], ["t", 1850, 1150, 0.05, "square", 0.032, 0.008],
				["t", 620, 520, 0.09, "triangle", 0.022, 0.02], ["t", 180, 110, 0.1, "sine", 0.03, 0.03]],
			plate: [["t", 240, 175, 0.26, "triangle", 0.032, 0], ["n", 0.2, "bandpass", 900, 2.5, 0.026, 0.02],
				["t", 150, 88, 0.14, "sine", 0.045, 0.3], ["n", 0.05, "lowpass", 520, 0.9, 0.028, 0.3]],
			comms: [["n", 0.18, "bandpass", 1600, 1.6, 0.028, 0], ["t", 1200, 1200, 0.035, "square", 0.028, 0.02],
				["t", 900, 900, 0.03, "square", 0.02, 0.07], ["n", 0.06, "highpass", 3400, 0.7, 0.018, 0.16]],
			taskdone: [["t", 1046, 1046, 0.12, "triangle", 0.04, 0], ["t", 784, 784, 0.12, "triangle", 0.038, 0.13],
				["t", 523, 523, 0.26, "triangle", 0.042, 0.26], ["t", 1046, 1046, 0.3, "sine", 0.02, 0.26],
				["n", 0.05, "lowpass", 900, 0.8, 0.012, 0.26]],
			up: [["t", 480, 900, 0.13, "triangle", 0.045, 0]],
			down: [["t", 620, 260, 0.2, "triangle", 0.04, 0]],
			thud: [["t", 150, 52, 0.22, "sine", 0.09, 0], ["t", 90, 40, 0.3, "triangle", 0.05, 0.01],
				["n", 0.09, "lowpass", 380, 1, 0.05, 0], ["n", 0.03, "highpass", 4000, 0.7, 0.01, 0]],
			alarm: [["t", 880, 660, 0.16, "square", 0.05, 0], ["t", 880, 660, 0.16, "square", 0.05, 0.22],
				["t", 880, 660, 0.16, "square", 0.05, 0.44], ["t", 220, 150, 0.5, "sawtooth", 0.035, 0]],
			/* action sounds: one per ACTIONS entry that declares a `sound` */
			wave: [["t", 520, 780, 0.16, "triangle", 0.03, 0], ["n", 0.06, "bandpass", 1800, 4, 0.012, 0]],
			nod: [["t", 620, 880, 0.11, "triangle", 0.028, 0], ["t", 880, 660, 0.09, "triangle", 0.02, 0.16]],
			deny: [["t", 400, 300, 0.12, "square", 0.03, 0], ["t", 300, 220, 0.12, "square", 0.025, 0.15],
				["n", 0.03, "bandpass", 1800, 6, 0.01, 0]],
			stretch: [["t", 140, 200, 0.35, "sawtooth", 0.022, 0], ["n", 0.3, "bandpass", 320, 5, 0.015, 0],
				["t", 900, 900, 0.04, "square", 0.015, 0.36]],
			hop: [["t", 200, 420, 0.12, "sine", 0.03, 0], ["t", 140, 55, 0.16, "sine", 0.05, 0.26],
				["n", 0.06, "lowpass", 400, 0.9, 0.03, 0.26]],
			step: [["t", 120, 60, 0.09, "sine", 0.045, 0], ["n", 0.045, "lowpass", 500, 0.8, 0.025, 0]],
			stomp: [["t", 170, 48, 0.24, "sine", 0.085, 0], ["t", 120, 60, 0.18, "sawtooth", 0.03, 0.01],
				["n", 0.11, "lowpass", 320, 1, 0.05, 0], ["n", 0.035, "highpass", 3800, 0.7, 0.012, 0]],
			charge: [["t", 120, 900, 1.1, "sawtooth", 0.035, 0, 0.25], ["t", 60, 180, 1.2, "sine", 0.03, 0, 0.3],
				["n", 1, "bandpass", 500, 3, 0.03, 0, 4000], ["t", 1760, 1760, 0.05, "square", 0.025, 1.15]],
			roar: [["t", 300, 78, 1, "sawtooth", 0.075, 0], ["t", 150, 39, 1.15, "square", 0.04, 0.05],
				["n", 0.95, "bandpass", 760, 6, 0.03, 0, 420],
				["n", 0.8, "bandpass", 1250, 8, 0.022, 0.05, 700],
				["n", 0.35, "lowpass", 240, 0.9, 0.02, 0.7]],
			salute: [["t", 700, 1050, 0.14, "triangle", 0.028, 0], ["n", 0.05, "bandpass", 2000, 5, 0.012, 0],
				["t", 1400, 1400, 0.05, "square", 0.02, 0.5]],
			/* designed in T2, kept ready for later trigger points (README marks them) */
			power: [["t", 60, 180, 0.55, "sine", 0.05, 0, 0.12], ["t", 220, 880, 0.7, "sawtooth", 0.035, 0, 0.2],
				["t", 1560, 1560, 0.05, "square", 0.03, 0.62]],
			hum: [["t", 82, 82, 1.4, "triangle", 0.012, 0, 0.35], ["t", 123, 123, 1.4, "sine", 0.008, 0.05, 0.35]],
			poke: [["t", 1046, 1568, 0.045, "square", 0.03, 0], ["t", 2093, 2093, 0.03, "square", 0.018, 0.06]],
			grab: [["t", 320, 520, 0.07, "square", 0.035, 0], ["n", 0.04, "highpass", 2000, 0.7, 0.02, 0]],
			servo: [["t", 180, 150, 0.09, "sawtooth", 0.03, 0], ["n", 0.025, "bandpass", 2600, 8, 0.015, 0]],
			look: [["t", 260, 300, 0.12, "sawtooth", 0.02, 0], ["n", 0.02, "bandpass", 2200, 8, 0.01, 0]],
			/* The only description of the A.T. field sound anyone could point at is a
			   listener one, not a production one: "really soothing, sounds kinda similar
			   to binaural beats" (forum.evageeks.org/viewtopic.php?t=13974). Binaural
			   beats ARE a close-interval pair, so the 220/226Hz layers below beat at 6Hz
			   - the theta range that description points to. Labelled as a community
			   impression, not as a production source. */
			atfield: [["t", 1200, 300, 0.6, "sine", 0.035, 0, 0.04], ["t", 300, 1200, 0.6, "triangle", 0.025, 0, 0.04],
				["n", 0.5, "bandpass", 400, 3, 0.03, 0, 3000], ["t", 55, 55, 0.7, "sine", 0.03, 0, 0.2],
				["t", 220, 220, 0.75, "sine", 0.026, 0.05, 0.25], ["t", 226, 226, 0.75, "sine", 0.024, 0.05, 0.25],
				/* T17: the barrier now ignites in three rings (atHex + .18s/.36s delays),
				   so ring 2 and ring 3 get their own lock transient at exactly those
				   offsets - the ignition frame of each ring is 3% of 1800ms = 54ms. */
				["n", 0.05, "highpass", 2600, 0.9, 0.02, 0.23], ["n", 0.05, "highpass", 2600, 0.9, 0.018, 0.41]],
			spark: [["n", 0.06, "highpass", 3500, 0.9, 0.03, 0], ["n", 0.04, "bandpass", 6000, 12, 0.02, 0.07],
				["t", 2400, 600, 0.05, "square", 0.02, 0.12]],
			count: [["t", 1480, 1480, 0.07, "square", 0.035, 0], ["t", 1480, 1480, 0.07, "square", 0.02, 0.12]],
			/* T8: designed in SFX_RESEARCH.md from EvaWiki canon; each entry names the
			   fact it dramatizes. tests/audio.mjs holds every one of them to layer gain
			   <= GAIN_CAP, delay+dur <= 2s, and summed overlap <= 0.26. */
			/* Prog Knife: kept in the left shoulder pylon, blade "vibrates at an
			   extremely high frequency". L1+L2 sit 60Hz apart deliberately - the beat
			   between them is the vibration you hear, not either tone on its own. Both
			   are held near 0.01 because 4-5kHz is where the ear is most sensitive. */
			prog: [["t", 4200, 5400, 0.5, "square", 0.014, 0.12, 0.05], ["t", 4260, 5470, 0.5, "square", 0.01, 0.12, 0.05],
				["n", 0.035, "bandpass", 3200, 9, 0.022, 0], ["t", 260, 190, 0.1, "sawtooth", 0.024, 0.03],
				["n", 0.12, "highpass", 6500, 1.2, 0.012, 0.12]],
			/* Berserk: the unit "forcibly tear[s] open its wired-shut jaws". Bolt shear,
			   metal yielding (60ms attack, so it bends rather than gets hit), the tear
			   itself darkening 900->200Hz as the gap widens, then the plate lands. */
			jaw: [["n", 0.04, "highpass", 5200, 0.9, 0.03, 0], ["t", 270, 165, 0.42, "sawtooth", 0.03, 0.02, 0.06],
				["n", 0.34, "lowpass", 900, 1.4, 0.032, 0.03, 200], ["t", 96, 60, 0.34, "triangle", 0.04, 0.03],
				["n", 0.045, "bandpass", 3000, 10, 0.022, 0.44]],
			/* "Internal Battery countdown timer": one minute at full power, five at
			   minimum. Two flat 1245Hz beeps - no glide on purpose, a countdown has no
			   opinion - over a sagging 92->88Hz warning floor. */
			battery: [["t", 1245, 1245, 0.055, "square", 0.032, 0], ["t", 1245, 1245, 0.055, "square", 0.032, 0.3],
				["t", 92, 88, 0.62, "sine", 0.045, 0, 0.1], ["n", 0.02, "bandpass", 2400, 12, 0.012, 0.3]],
			/* Umbilical cable: the connector is "visually similar to a three-point
			   plug". Pressure release, plug seats, latch, then current builds over a
			   0.22s attack - power arriving, not a switch being flipped. */
			umbilical: [["n", 0.16, "highpass", 1800, 1.1, 0.03, 0, 600], ["t", 135, 58, 0.16, "sine", 0.055, 0.14],
				["n", 0.05, "bandpass", 2600, 8, 0.02, 0.14], ["t", 68, 190, 0.55, "sawtooth", 0.028, 0.18, 0.22],
				["t", 1568, 1568, 0.05, "square", 0.022, 0.72]],
			/* Cable severed, switch to internal battery. The 1046->880 tail falls
			   exactly where `umbilical`'s confirm rises: down means degraded. */
			unplug: [["n", 0.03, "highpass", 5000, 0.8, 0.032, 0], ["t", 900, 190, 0.34, "sawtooth", 0.03, 0.01],
				["t", 125, 46, 0.22, "sine", 0.05, 0.02], ["n", 0.1, "lowpass", 420, 1, 0.03, 0.02],
				["t", 1046, 880, 0.09, "square", 0.026, 0.42]],
			/* S2 Engine: "limitless source of energy", "double-helical in structure".
			   55 and 56.5Hz beat at 1.5Hz - two strands winding round each other and
			   never settling. Span 1.65s is close to the 2s cap: to hold the drone
			   longer, re-trigger it (throttled at 6s), do not stretch `dur`. */
			s2: [["t", 55, 55, 1.5, "sine", 0.035, 0, 0.45], ["t", 56.5, 56.5, 1.5, "sine", 0.03, 0, 0.45],
				["t", 220, 331, 1.4, "triangle", 0.016, 0.1, 0.5], ["n", 1.3, "bandpass", 320, 4, 0.026, 0.1, 2600],
				["t", 1760, 2637, 0.3, "square", 0.014, 1.35]],
			/* An A.T. Field becomes visible where it "violently collides with anything
			   else, forming concentric octagonal yellow lines": L3/L4 are a 3:2 pair
			   falling together - one source, two radii. Loudest T8 kind at 0.174
			   summed, still short of roar's 0.24. */
			atburst: [["t", 240, 62, 0.24, "sine", 0.075, 0], ["n", 0.26, "bandpass", 900, 5, 0.03, 0, 4400],
				["t", 1320, 660, 0.3, "square", 0.02, 0.02], ["t", 1979, 990, 0.3, "square", 0.014, 0.05],
				["t", 49, 49, 0.4, "sine", 0.035, 0, 0.12]],
			/* The entry plug is "filled with the liquid LCL", then "electrolysed". The
			   lowpass sweeping 1300->260 is the water swallowing the highs as the
			   level rises; the 700Hz Q11 layer is the bubbles. */
			lcl: [["n", 0.62, "lowpass", 1300, 1.2, 0.038, 0, 260], ["t", 72, 116, 0.6, "sine", 0.04, 0.02, 0.2],
				["n", 0.4, "bandpass", 700, 11, 0.022, 0.16], ["t", 2400, 1200, 0.06, "square", 0.018, 0.66],
				["t", 1318, 1760, 0.09, "triangle", 0.02, 0.74]],
			/* Evas are "biomechanical": under the servos there is a heart. S1, then a
			   lower, shorter, quieter S2 - two equal thumps would read as footsteps. */
			pulse: [["t", 64, 38, 0.15, "sine", 0.055, 0], ["n", 0.06, "lowpass", 210, 1.1, 0.026, 0],
				["t", 58, 34, 0.12, "sine", 0.04, 0.23], ["n", 0.04, "lowpass", 190, 1.1, 0.018, 0.23]],
			/* Out of power the unit becomes "completely lifeless, unable to even move".
			   The closing tick is a dull 240Hz instead of the 1046Hz+ every healthy
			   confirm uses: this is the sound of something that stopped. */
			lifeless: [["t", 430, 62, 0.8, "sawtooth", 0.03, 0], ["t", 112, 44, 0.9, "triangle", 0.042, 0],
				["n", 0.55, "bandpass", 3600, 3, 0.018, 0, 420], ["n", 0.06, "lowpass", 300, 1.2, 0.032, 0.9],
				["t", 240, 240, 0.05, "square", 0.016, 0.96]],
			/* Magi: three supercomputers ruling "by majority decision". Melchior,
			   Balthasar and Casper get equal gain and equal spacing, then the verdict
			   an octave up. Fully sequential, so 0.032 summed - the quietest kind
			   here, which it has to be: it fires on every landed tool call. */
			magi: [["t", 1046, 1046, 0.045, "square", 0.026, 0], ["t", 1244, 1244, 0.045, "square", 0.026, 0.11],
				["t", 1568, 1568, 0.045, "square", 0.026, 0.22], ["t", 2093, 2093, 0.07, "triangle", 0.022, 0.34],
				["n", 0.02, "bandpass", 5200, 12, 0.01, 0.34]],
			/* Episode 01 brings the pilot up in stages: first stage connection,
			   secondary contacts, A-10 nerve, bi-directional circuits open. Four
			   rising steps, all triangle - the sound of nothing being wrong. */
			sync: [["t", 660, 660, 0.05, "triangle", 0.024, 0], ["t", 880, 880, 0.05, "triangle", 0.024, 0.14],
				["t", 1108, 1108, 0.05, "triangle", 0.024, 0.28], ["t", 1320, 1568, 0.16, "triangle", 0.026, 0.42],
				["n", 0.3, "bandpass", 1400, 6, 0.014, 0.42, 3200]],
			/* Movement kinds for the T7 actions that were parked on `step` / `servo`.
			   Hydraulics sink (brightness falling 700->260), weight lands, plate ticks. */
			crouch: [["t", 210, 120, 0.3, "sawtooth", 0.026, 0], ["n", 0.26, "lowpass", 700, 1.1, 0.022, 0.02, 260],
				["t", 110, 62, 0.18, "sine", 0.05, 0.3], ["n", 0.05, "lowpass", 340, 1.2, 0.028, 0.3],
				["n", 0.03, "bandpass", 2400, 9, 0.014, 0.34]],
			/* Half the summed peak of `step` (0.036 vs 0.070): tiptoeing has to read as
			   quieter than walking or the action is pointless. */
			tiptoe: [["t", 190, 130, 0.05, "sine", 0.022, 0], ["n", 0.03, "bandpass", 1500, 7, 0.012, 0],
				["t", 175, 120, 0.05, "sine", 0.018, 0.34], ["n", 0.028, "bandpass", 1400, 7, 0.01, 0.34],
				["n", 0.02, "highpass", 5000, 0.9, 0.008, 0.36]],
			/* Hip servo turning: pitch and sole scrape rise together, then settle back
			   down and a detent locks. `servo` alone had no sense of direction. */
			pivot: [["t", 160, 205, 0.22, "sawtooth", 0.026, 0], ["n", 0.2, "bandpass", 900, 5, 0.02, 0.02, 2200],
				["t", 205, 150, 0.14, "sawtooth", 0.02, 0.22], ["n", 0.035, "bandpass", 2600, 9, 0.013, 0.34]]
		};
		/** Kind names in table order. */
		const SFX_KINDS = Object.keys(SFX);
		/** Legacy names kept working: the pre-action berserk call site says `growl`. */
		const SFX_ALIAS = { growl: "roar" };
		/** Own-property lookup, so `constructor`/`__proto__` are not kinds. */
		function ownOf(table, key, fallback) {
			return Object.prototype.hasOwnProperty.call(table, key) ? table[key] : fallback;
		}
		/**
		 * The one master GainNode every layer feeds, created per AudioContext. A
		 * context swap (unmount closes it) invalidates the cache via `busOf`.
		 * @param ac - live AudioContext.
		 * @param box - the pet's mutable bag, used as the cache.
		 */
		function bus(ac, box) {
			if (box.bus !== undefined && box.busOf === ac) return box.bus;
			const g = ac.createGain();
			g.gain.value = BUS_GAIN;
			g.connect(ac.destination);
			box.bus = g;
			box.busOf = ac;
			return g;
		}
		/**
		 * One synthesized tone: oscillator plus an exponential attack/decay gain.
		 * `attack` defaults to 14ms; slow-swell layers pass their own.
		 */
		function tone(ac, f0, f1, dur, type, gain, delay, attack, out) {
			const t0 = ac.currentTime + (delay || 0);
			const osc = ac.createOscillator();
			const g = ac.createGain();
			const rise = attack === undefined ? 0.014 : Math.min(attack, dur * 0.6);
			osc.type = type;
			osc.frequency.setValueAtTime(f0, t0);
			if (f1 !== f0) osc.frequency.exponentialRampToValueAtTime(Math.max(30, f1), t0 + dur);
			g.gain.setValueAtTime(0.0001, t0);
			g.gain.exponentialRampToValueAtTime(Math.min(gain, GAIN_CAP), t0 + rise);
			g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
			osc.connect(g);
			g.connect(out || ac.destination);
			osc.start(t0);
			osc.stop(t0 + dur + 0.03);
		}
		/**
		 * One second of white noise, generated once per AudioContext and reused by
		 * every noise layer (looped for longer sounds). Web Audio has no noise
		 * oscillator, so the buffer is filled by hand. A refused `createBuffer`
		 * caches `null`: noise layers then drop out and tones still play.
		 */
		function noiseBuf(ac, box) {
			if (box.noise !== undefined && box.noiseOf === ac) return box.noise;
			let buf = null;
			try {
				const rate = ac.sampleRate || 44100;
				buf = ac.createBuffer(1, Math.floor(rate), rate);
				const data = buf.getChannelData(0);
				for (let i = 0; i < data.length; i += 1) data[i] = Math.random() * 2 - 1;
			} catch (error) {
				buf = null;
			}
			box.noise = buf;
			box.noiseOf = ac;
			return buf;
		}
		/** One filtered noise burst: shared buffer -> biquad -> enveloped gain -> out. */
		function noise(ac, box, dur, type, freq, q, gain, delay, freqTo, out) {
			const buf = noiseBuf(ac, box);
			if (buf === null || buf === undefined) return;
			const t0 = ac.currentTime + (delay || 0);
			const src = ac.createBufferSource();
			const flt = ac.createBiquadFilter();
			const g = ac.createGain();
			src.buffer = buf;
			src.loop = true;
			flt.type = type;
			flt.frequency.setValueAtTime(freq, t0);
			if (freqTo !== undefined && freqTo !== freq) {
				flt.frequency.exponentialRampToValueAtTime(Math.max(30, freqTo), t0 + dur);
			}
			if (flt.Q !== undefined && flt.Q !== null) flt.Q.value = q;
			g.gain.setValueAtTime(0.0001, t0);
			g.gain.exponentialRampToValueAtTime(Math.min(gain, GAIN_CAP), t0 + Math.min(0.006, dur * 0.5));
			g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
			src.connect(flt);
			flt.connect(g);
			g.connect(out || ac.destination);
			src.start(t0);
			src.stop(t0 + dur + 0.03);
		}
		/**
		 * Play one named effect off `SFX`. Every refusal is silent and total: a
		 * muted pet, a context that was never created (no user gesture yet, or no
		 * Web Audio at all), an unknown kind, and a kind still inside its throttle
		 * window all build zero nodes. A throwing context is swallowed too, so a
		 * policy-blocked browser never breaks the pet.
		 * @param box - the pet's mutable bag: `sound`, `audio`, and the caches.
		 * @param kind - effect name (or a legacy alias).
		 * @returns true only when nodes were actually scheduled.
		 */
		/* ---- T20 real-audio layer ------------------------------------------------
		   Every sound in this pet is synthesized, which is honest but generic. The
		   host half serves whatever the user drops into ~/.dsh/eva01-audio, and this
		   layer sits IN FRONT of the synthesizer: a kind with a matching file plays
		   the file, a kind without one plays its recipe exactly as before. Nothing
		   is bundled - no audio ships with the plugin. */
		const AUDIO_MANIFEST_URL = "/eva01-audio/manifest";
		const AUDIO_FILE_URL = "/eva01-audio/file/";
		/** Friendly file base name -> the synth kind it replaces. */
		const SAMPLE_ALIAS = {
			click: "blip",
			"task-start": "up",
			start: "up",
			"task-done": "taskdone",
			done: "taskdone",
			complete: "taskdone",
			alert: "alarm",
			/* NOT "growl": that is only the legacy alias. playSfx resolves SFX_ALIAS
			   before it consults the sample map, so slots must name resolved kinds. */
			berserk: "roar"
		};
		/**
		 * Sample levelling (T21). A blanket gain cannot work: the files a user drops
		 * in are mastered anywhere between -0.2 and -10 dBFS, so a constant 0.5 made
		 * `berserk.mp3` land ~14dB above the loudest synthesized kind. Each decoded
		 * file is peak-measured once and levelled to the synth's own ceiling instead.
		 */
		/** Pre-bus peak samples are levelled to, just above the loudest synth kind. */
		const SAMPLE_PEAK_TARGET = 0.13;
		/** Never amplify a quiet file beyond unity, whatever its measured peak. */
		const SAMPLE_GAIN_MAX = 1;
		/** Looping work music sits well under the effects. */
		const BGM_PEAK_TARGET = 0.035;

		/**
		 * Peak absolute sample of a decoded buffer, scanned once per file. A stride
		 * bounds the work so a long BGM cannot stall the page.
		 * @returns the peak, or 1 when the buffer cannot be read (no amplification).
		 */
		function peakOfBuffer(buffer) {
			let peak = 0;
			try {
				const channels = Math.min(buffer.numberOfChannels, 2);
				const stride = Math.max(1, Math.floor((buffer.length * channels) / 2000000));
				for (let c = 0; c < channels; c += 1) {
					const data = buffer.getChannelData(c);
					for (let i = 0; i < data.length; i += stride) {
						const v = data[i] < 0 ? -data[i] : data[i];
						if (v > peak) peak = v;
					}
				}
			} catch (error) {
				return 1;
			}
			return peak > 0 ? peak : 1;
		}

		/** Playback gain that puts a file whose peak is `peak` at `target`. */
		function sampleGainFor(peak, target) {
			const p = typeof peak === "number" && peak > 0.0005 ? peak : 1;
			const t = typeof target === "number" && target > 0 ? target : SAMPLE_PEAK_TARGET;
			return Math.min(t / p, SAMPLE_GAIN_MAX);
		}

		/**
		 * Fetch and decode one file into an AudioBuffer, once. The first request for a
		 * kind returns false (decode is async) and the synth answers that one beat;
		 * from the second occurrence on, the real sample plays.
		 * @param box - the pet bag; carries `audio` and the decoded cache.
		 * @param file - file name as listed by the manifest.
		 */
		function loadSample(box, file) {
			if (box.buffers === undefined) box.buffers = {};
			const slot = box.buffers[file];
			if (slot !== undefined) return slot.buffer;
			box.buffers[file] = { buffer: null };
			const ac = box.audio;
			if (ac === null || ac === undefined || typeof window.fetch !== "function") return null;
			try {
				window.fetch(AUDIO_FILE_URL + encodeURIComponent(file))
					.then(function (res) { return res.ok ? res.arrayBuffer() : Promise.reject(new Error(String(res.status))); })
					.then(function (bytes) { return ac.decodeAudioData(bytes); })
					.then(function (buffer) { box.buffers[file] = { buffer: buffer, peak: peakOfBuffer(buffer) }; })
					.catch(function () { box.buffers[file] = { buffer: null, failed: true }; });
			} catch (error) {
				box.buffers[file] = { buffer: null, failed: true };
			}
			return null;
		}

		/**
		 * Play the user file mapped to one kind, if there is one and it is decoded.
		 * @returns true only when a real sample was scheduled.
		 */
		/**
		 * Turn the manifest file list into a kind map. Two ways to hit a kind: the
		 * friendly names in SAMPLE_ALIAS (click / task-start / task-done / alert /
		 * berserk), or a file named exactly after any SFX kind (roar.mp3, spear.mp3,
		 * atfield.ogg ...). bgm.* / music.* becomes the looping work track.
		 * @param files - manifest entries.
		 * @returns { map: kind -> file, bgm: file|null, unused: [file] }
		 */
		function mapSamples(files) {
			const map = {};
			const unused = [];
			let bgm = null;
			for (let i = 0; i < files.length; i += 1) {
				const name = files[i] === null || files[i] === undefined ? "" : String(files[i].name);
				if (name === "") continue;
				const base = name.replace(/\.[^.]+$/, "").toLowerCase();
				if (base === "bgm" || base === "music") { bgm = name; continue; }
				const viaAlias = ownOf(SAMPLE_ALIAS, base, undefined);
				const viaKind = ownOf(SFX, base, undefined) === undefined ? undefined : base;
				const kind = viaAlias === undefined ? viaKind : viaAlias;
				if (kind === undefined) { unused.push(name); continue; }
				map[kind] = name;
			}
			return { map: map, bgm: bgm, unused: unused };
		}

		function playSample(box, kind) {
			if (box.samples === undefined || box.samples === null) return false;
			const file = ownOf(box.samples, kind, undefined);
			if (typeof file !== "string") return false;
			const buffer = loadSample(box, file);
			if (buffer === null || buffer === undefined) return false;
			const ac = box.audio;
			try {
				const src = ac.createBufferSource();
				src.buffer = buffer;
				const g = ac.createGain();
				const slot = ownOf(box.buffers, file, undefined);
				g.gain.value = sampleGainFor(slot === undefined ? 1 : slot.peak, SAMPLE_PEAK_TARGET);
				src.connect(g);
				g.connect(bus(ac, box));
				src.start();
				/* The file's own length becomes this kind's floor gap: a 5s alert must
				   not be able to overlap itself however often the state flaps. */
				const dur = typeof buffer.duration === "number" ? buffer.duration : 0;
				if (dur > 0) {
					if (box.sampleGap === undefined || box.sampleGap === null) box.sampleGap = {};
					box.sampleGap[kind] = dur * 0.95;
				}
				return true;
			} catch (error) {
				return false;
			}
		}

		function playSfx(box, kind) {
			if (box === null || box === undefined) return false;
			if (box.sound !== true) return false;
			const ac = box.audio;
			if (ac === null || ac === undefined) return false;
			if (typeof kind !== "string" || kind === "") return false;
			const name = ownOf(SFX_ALIAS, kind, kind);
			const spec = ownOf(SFX, name, undefined);
			if (!Array.isArray(spec)) return false;
			if (box.last === undefined || box.last === null) box.last = {};
			const now = typeof ac.currentTime === "number" ? ac.currentTime : 0;
			/* Two gaps guard one kind: the declared synth throttle, and - when a user
			   file answers this kind - that file's own duration. The larger wins. */
			const declared = ownOf(THROTTLE, name, undefined);
			const fromFile = box.sampleGap === undefined || box.sampleGap === null
				? undefined
				: ownOf(box.sampleGap, name, undefined);
			const gap = fromFile === undefined
				? declared
				: Math.max(declared === undefined ? 0 : declared, fromFile);
			if (gap !== undefined && box.last[name] !== undefined && now - box.last[name] < gap) return false;
			try {
				if (ac.state === "suspended" && ac.resume) ac.resume();
			} catch (error) {
				/* resume rejected: keep going, scheduling is still harmless */
			}
			/* T20: a user file for this kind replaces the recipe. Placed AFTER the
			   throttle check so a sample cannot machine-gun either, and before the
			   layer loop so no synth node is built when the sample plays. */
			if (playSample(box, name)) {
				box.last[name] = now;
				return true;
			}
			let played = false;
			try {
				const out = bus(ac, box);
				for (let i = 0; i < spec.length; i += 1) {
					const L = spec[i];
					if (L[0] === "t") tone(ac, L[1], L[2], L[3], L[4], L[5], L[6], L[7], out);
					else noise(ac, box, L[1], L[2], L[3], L[4], L[5], L[6], L[7], out);
					played = true;
				}
			} catch (error) {
				/* audio unavailable mid-flight: stay silent */
			}
			if (played) box.last[name] = now;
			return played;
		}
		//#endregion

		//#region conversation feed
		/**
		 * The four conversation facts the pet reacts to. Absent sessions service,
		 * unopened session or a snapshot shape this version does not understand all
		 * fold to this value, which renders exactly like the pre-feed pet.
		 */
		const EMPTY_FEED = {
			tools: 0,
			angels: 0,
			op: null,
			error: null
		};
		/**
		 * Fold one `ConversationSnapshot` into the facts the HUD shows: landed tool
		 * results plus in-flight calls (`tools`), failed tool results and turn
		 * errors (`angels`), the newest running tool name (`op`), and the session's
		 * last agent error text (`error`).
		 * @param snap - conversation snapshot read off the session face.
		 */
		function readFeed(snap) {
			const nodes = Array.isArray(snap.nodes) ? snap.nodes : [];
			let tools = 0;
			let angels = 0;
			for (let i = 0; i < nodes.length; i += 1) {
				const node = nodes[i];
				if (node === null || node === undefined) continue;
				if (node.kind === "tool-result") {
					tools += 1;
					if (node.isError === true) angels += 1;
				} else if (node.kind === "turn-error") angels += 1;
			}
			const calls = Array.isArray(snap.runningCalls) ? snap.runningCalls : [];
			const head = calls.length > 0 ? calls[calls.length - 1] : null;
			return {
				tools: tools + calls.length,
				angels: angels,
				op: head === null || head === undefined || head.name === undefined ? null : String(head.name),
				error: typeof snap.lastAgentError === "string" && snap.lastAgentError !== "" ? snap.lastAgentError : null
			};
		}
		/**
		 * Cheap change key over the folded facts. A streaming assistant notifies on
		 * every token while leaving all four unchanged, so the fold runs only when
		 * this string moves.
		 * @param snap - conversation snapshot read off the session face.
		 */
		function feedSig(snap) {
			const nodes = Array.isArray(snap.nodes) ? snap.nodes : [];
			const calls = Array.isArray(snap.runningCalls) ? snap.runningCalls : [];
			const head = calls.length > 0 ? calls[calls.length - 1] : null;
			return nodes.length + "|" + calls.length + "|" + (head === null || head === undefined ? "" : String(head.callId)) + "|" + (typeof snap.lastAgentError === "string" ? snap.lastAgentError : "");
		}
		/**
		 * Subscribe one session's conversation assembly and report every folded
		 * change. `shell.overlay` is root-scoped, so its standard props carry the
		 * session list but no session face: the current session's assembly is
		 * resolved here through the sessions service.
		 * @param service - client sessions service, or undefined on a host without one.
		 * @param sessionId - current session id, or undefined with no selection.
		 * @param onFeed - receives `(feed, first)`; `first` marks the initial read,
		 *   whose error text is the alarm baseline rather than a new failure.
		 * @returns a disposer; an unresolvable session reports EMPTY_FEED once.
		 */
		function subscribeFeed(service, sessionId, onFeed) {
			if (service === undefined || service === null || typeof service.binding !== "function" || sessionId === undefined || sessionId === null) {
				onFeed(EMPTY_FEED, true);
				return function () {};
			}
			let binding;
			try {
				binding = service.binding(sessionId);
			} catch (error) {
				binding = undefined;
			}
			const face = binding === undefined || binding === null ? undefined : binding.session;
			if (face === undefined || face === null || typeof face.getSnapshot !== "function" || typeof face.subscribe !== "function") {
				onFeed(EMPTY_FEED, true);
				return function () {};
			}
			let sig = null;
			let first = true;
			/** Re-fold only when the change key moves (token streams leave it equal). */
			function read() {
				let snap;
				try {
					snap = face.getSnapshot();
				} catch (error) {
					return;
				}
				if (snap === undefined || snap === null) return;
				const next = feedSig(snap);
				if (next === sig) return;
				sig = next;
				const wasFirst = first;
				first = false;
				onFeed(readFeed(snap), wasFirst);
			}
			read();
			let off;
			try {
				off = face.subscribe(read);
			} catch (error) {
				off = undefined;
			}
			return function () {
				if (typeof off === "function") off();
			};
		}
		/**
		 * Mood priority: a forced berserk outranks the angel alert, which outranks
		 * a running tool call, which outranks plain session state.
		 * @param state - berserk/alert flags, running tool name, session facts.
		 */
		function moodOf(state) {
			if (state.berserk === true) return "berserk";
			if (state.alert === true) return "alert";
			if (state.op !== null && state.op !== undefined) return "tool";
			if (state.running === true || state.busy > 0) return "active";
			if (state.pending === true) return "pending";
			return "idle";
		}
		/**
		 * HUD label of one mood.
		 * @param mood - mood key.
		 */
		function labelOf(mood) {
			if (mood === "berserk") return "BERSERK";
			if (mood === "alert") return "ALERT";
			if (mood === "tool") return "OPERATE";
			if (mood === "active") return "ACTIVE";
			if (mood === "pending") return "STANDBY";
			return "IDLE";
		}
		/**
		 * Sync-rate target of one mood; the HUD converges on it every 0.9s.
		 * @param mood - mood key.
		 */
		function syncTargetOf(mood) {
			if (mood === "berserk") return 400;
			if (mood === "alert") return 33;
			if (mood === "tool") return 94;
			if (mood === "active") return 88;
			if (mood === "pending") return 71;
			return 60;
		}
		/**
		 * The NERV readout under the body: mood label, sync rate and bar, the angel
		 * alarm row, and one status line (berserk countdown, running tool name,
		 * landed tool count, other running sessions, or the umbilical default).
		 * @param props - `mood`, `sync`, `power` (berserk seconds), `busy` (running
		 *   sessions) and the folded conversation `feed`.
		 */
		function Hud(props) {
			const mood = props.mood;
			const sync = props.sync;
			const feed = props.feed === undefined ? EMPTY_FEED : props.feed;
			const busy = props.busy === undefined ? 0 : props.busy;
			const power = props.power === undefined ? 0 : props.power;
			const pct = mood === "berserk" ? Math.min(100, sync / 4) : Math.min(100, sync);
			const mm = Math.floor(power / 60);
			const ss = power % 60;
			const status = mood === "berserk" ? "PWR " + mm + ":" + (ss < 10 ? "0" + ss : String(ss)) : feed.op !== null ? el("span", { className: "eva01-op" }, "OP " + feed.op) : feed.tools > 0 ? "TOOL " + feed.tools : busy > 0 ? "ACT " + busy : "UMBILICAL LINKED";
			return el(
				"div",
				{ className: "eva01-hud" },
				el("div", { className: "eva01-hudscan" }),
				el("div", null, "EVA-01 · ", el("b", null, labelOf(mood))),
				el("div", null, "SYNC " + sync.toFixed(1) + "%"),
				el("div", { className: "eva01-bar" }, el("i", { style: { width: pct + "%" } })),
				mood === "alert" ? el("div", { className: "eva01-alarm" }, "⚠ PATTERN BLUE" + (feed.angels > 1 ? " ×" + feed.angels : "")) : null,
				el(
					"div",
					{ className: "eva01-power" },
					el("span", { className: "eva01-led" }),
					status
				)
			);
		}
		//#endregion

		//#region surface
		/**
		 * EVA Unit-01 desktop pet: a draggable full-body Unit-01 with a NERV
		 * sync-rate HUD. Mood follows live session state read from the standard
		 * `useSessions` hook — running sessions raise the sync rate, a session
		 * blocked on user interaction drops it to standby — plus the current
		 * session's conversation assembly read through `props.sessions`: a running
		 * tool call enters OPERATE and a fresh agent error raises the angel ALERT.
		 * A double tap forces the berserk state.
		 * @param props - shell.overlay standard props, plus the optional client
		 *   `sessions` service supplied by this package's plugin body. Without it
		 *   the pet renders exactly as it did before the conversation feed existed.
		 */
		/* Rig art: the reference illustration cut into parts along measured armour
		   seams, each exported at 2x its on-screen size (a 240px frame over a 300-unit
		   viewBox makes one unit 0.8px) and inlined as a data URI, so the plugin still
		   ships as a single browser file with no asset route to serve. */
		const ART = {
			finL: { d: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAwAAAAdCAYAAACe/43ZAAADm0lEQVR42m2TzYuVZRTAf+c8z/veufc6zPjR2PgBtSlC2vgPSLV3ESVEHxCUtSiK2rkZ3FnSULmICioIWswQRvuQQJAwrEgk+9QYFVFnHO/Mve99nvc5p8WkJPSDs/xtfucceefMq45C5YGLK5dLL8yE8Sovz2zd+vNs2vHr04+8dH1u4cn6HJTFA4tF3rr4nMcqMCEVZ5fOc/Vypss0O7fcS7puJ+tSH3/7iY/m+Rc5euF5DzHSly5nL/3B0qUblFZM1a070YvdMsmUbPlmYjD92Ynjp76MmpRAD+hQlwmkVZSgxRpdT6tlbTwq2tfHrl659mhH6te1bRuyZxpNxE7Bq0TrglqkamPQtq4Hg/Wm1Syj7sorigXcC4ITqwoERBw3p20dK4YSYmmNsmYTaiWgCsUyMVQEBS8ZN8EtAIKZYdlIOZlaUtwzZpkqVsQYEMkgYKYbZQxS07JybQXFaswyIgZaIQTMDSEgrrhlwGiTMRpmVSsREUfUEFFUK9wMM4CAe3FVpyTW09jGqt4peKZYwhxiqBERVBRwRNsca4n3PbD7yOCXwSnt9SZDKQXEUIlUcQJ3B8DcMDI5J9ZXhwqgg9GVF6tujSsFd6oQURGsFMwcCRERGK0NAdChL/9UpKbFPArEMEZUUG2RWMixjzeB4eVlAKKnqu9FcBwEQhAc7owGaEYjv/DnkgMoKZiYIqI4UFc9QlDEFUxRCnk0kma1dABUrXbPUhTFvBBDhTuYOyCu1oonW9s+tfsiIKqldKpQhTYZhhFihahsbFixiFalpNOnT5z5eN/cvqAltT+kQfNFb1M3eLEWIMaAS0GsICkQmulJYCPrkcc/v9Gk9GOnU4urmwhUdYVIAc9YU3tVtv8O2MyeGVccCR771hqiEEMghoBhIBbySJqvjnz9FMDigcWiCG7ZzIqDOyEosQobx4ghpeaZN9/o3/5pBYjtNOaC63XqUIjepyCoCr2m247/3mF3CelWBDah0qE1J8ZAqAxrh96lM7l58y25W2iMlAWzaZIanb5SC+0m70kzGh6dPU+am5vTO8JwtEYuq5gPQUalIzFPru+Ks7535aFdez85/O3h9tyec3JHyON1Iw28lnE7xVS4v364uic9+P57L3y6ZblZ/ut2IYAIoDe7vc6wKzPbdvZWfisnVy6F4/MH350HOPbasTH/QRcWFkIZ+we2NPv9+Mr0/uF32/YfevbQ/MEPD1b8D/8ApcX++/c/mtMAAAAASUVORK5CYII=", x: 107.08, y: 59.95, w: 7.76, h: 18.43 },
			finR: { d: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA0AAAAlCAYAAACZFGMnAAAE4ElEQVR42n2VTYieVxWAn3Puve/3fTOJof7EBqmQoKlUpEUXxlWLiKgU1MUnbkRdtIK0C1diCx1HuxBRcFfiQlDQQseK4E8RkcwstCKmUJVJ2iQz+R3HNJ1k8v2+9733HBdhSkqjz/45nB/OOcItBHCAHz7/jWOjfP27937o8CcWB/3STmbhxs5o/NKLpx945lu/2xg+NwwC4O4iIr78s8eeHrzDnpz6Dkc/cJi3LS4gtdr2f7a48OrVLRvzyacf+fUp4Tae+OmXfdZcK4t3id579IguND0EY/P8mbp9aRR65dAln+mDevz4owngqZ98/VlZtGzaEZOqe6VaYTabMmvbMJm3XZbuntbjx3QvPQIHQ7DGrbLQ9AlEvBq1OJNRxUnpxs2p9dK+nyuAiLiRZ7V2NBrpxwFqYLXSth1lotRWUWm0FEy3tg7VJ5957GtpoA/N5uMuBQmDJoJXqnTkLqMloiXg1anFqi4vL1v1WU97ddFoLSYkRsGkUCWTywzrOqRW1J1ac9IvfXP43iL5s7M8rVqb2E99pHGK1luR5y3FneLZBr2G0fXRcS15dDg2+vHcZsdiSLFBouAiSBVqrrRdJcRgUSPvueddP4qjyc08Hg3qwkJCzAkBvDouUGulnWfcDSXRTjsuX9k4qL19QTR6qKVD1Ok1AVVBRajFmM8ztVai9pnuZv/3+a2i+/dHUk8xK8QAMQEuuAtWnZwrVkHpc/3qWC6cvaI6aEKK0UEg9pXYBCCAwfjmhK51UkxuGdqRXS+TwUyPfviubY2OeUXESEnBwcypXcWrEFPqLGtQab5z8fTFk/qHX5z9nlNB0JQEVcMdzIw2Z2rnVHNKVtk8d/EAgNbC55wC7tof9NAguEPXFXLuQKWEkFI1++M/Xjn9g6UTS1HNvbgrLoWm6YElVAA3cjbEGvHscubUmfcfu//YodXVVbTpD6J5IvUrMQ3AFnAyOU9o547YIDBN49Hu9FnruiNry2slWnUkCBqg10REQcRo2zm4epBGti7vzk/+/tUn9pZVVQSsEmMgRgEMxzFzSldMrKkHFhc/c9/wvuYjj95aWFVRxKHfT6AFp1BrYT5vUSLTUQ7nzt2YrK+s54cPHaoAUUVQgUE/oQHEBSWQ57U0YVFHk/Lj8xtbV4bPDcPyF5YNQAUHNUISRMGpzKctnql0jeaJ/W3j5MYuK4S9M6cmhkQlNhEwcKfrqov3w3xkly9sXN0aDocBqG80wgU0KE2vwbyiqlixKhZizbb659/+/YW77x7FlZWV2yR3RCGlgAiYQddWprutv/zSv1haQv+0fdFvv4+xMmHQB6mOh8LYgxdJMd+Imy/+cuMrf1nBl2U93y5pbBoW9g3AAlahemE2KWyc2nrn7XW8SYJITIpoBO9R2hntzVpz8a/yP1B3Q1KHY3ineOl4fWsayo0Pru29k7dIIXU0/YqRwbFGEjvbN0+srZ6QpSX0TpaKtIQIIpUUtNu91ok2u99nvP0aDz2oewN9U/dSil2QQSq1o4lJLp7aHb3w/LkFcFn9tty5JpsP0u41Ld1c8s5ro2bnqv9mfKb+6vHHP92srVHuJIWDRw6+e6fd+ejrO5fCzvbO9j//uvvUI1+8dn5z86yvr781tTd43+f3H7v/4QMvP/Cpt28ADIcE/g//BZYG2JW8uSxNAAAAAElFTkSuQmCC", x: 228.33, y: 57.04, w: 8.24, h: 23.28 },
			head: { d: "data:image/png;base64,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", x: 68.28, y: 26.0, w: 193.03, h: 96.52 },
			pylonL: { d: "data:image/png;base64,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", x: 72.16, y: 122.52, w: 32.49, h: 19.4 },
			pylonR: { d: "data:image/png;base64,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", x: 219.6, y: 122.52, w: 37.83, h: 19.4 },
			jaw: { d: "data:image/png;base64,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", x: 104.17, y: 122.52, w: 116.88, h: 35.89 },
			core: { d: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABMAAAAZCAYAAADTyxWqAAAEGklEQVR42oWUT6hdVxnFf9+397n3viQvr/gH0TpQLB34B0sFEUTfRCmx4EQfOBNx0E7aQkEQBIOgA2f9M6gDJ840j4CCQkUQ21RiC0o0JtI0MS1NTWP+8P7cd+495+z9rQ7uS9K8vrZrcjgb9uJb61trG8DPjj310MFPzX8xveuF3sZ5JIHhSGARfGD5bvphm+vT/1MwqgT0RG2Gxke5e2Xl55z93E8doItNBttGLmTOu8EAw7Ddf8ebdtbWJfvwD1P1z+TFaUseVzCBHJMwE7p1bQEBktAutSTIRls2o3QoA9Rmjo0KuJAco7xtlr3QneQJbDR4Z9c3HCDSlMGnyAIJMLvj0nshqBY2Z+nw4W84gPuApQG5MBIm23em/SBFGqLlwMHJE45kakjmgePggYh95rI9X4EtRKSJ2JptFMeMeqDf0DiRS1ZYS++VagksbjqzINFtMilAQVMTXdMzbXay59FY6j94ZBhmYSJhAnOEv8Pwm+G4LVF4JAaCnb4l3//gV14w8pe7eRvjlDMyHMf1/q6ZGXKjGRltu4OXUffLja1LJU+SgoqRgPwusdhrvigRNGOnL1P841/KJ5sDXYYQssUm5e+QI2nfycxEVc+B5YQ3fbecJ0EJETc9ViDVW3YptJt8Ie1JoAXmA5MlkX25ynIlyDiGMJyK3SqNLSLgi6lR7AktyArWBN40LZYDkUG2WLkNQL29zUUp0W5E7nQzIYzcJLxpGsyNUowIIQVGwSwwjNDiPHb1iSAUhCoRASRqsFA03ZaVviKqOgMpk8JJCJlwE2Y9VQNFIjwRSniMyeEMZYaVBuszfvk/03Lj/BAMnlq6GDSH6hCJqoLJUPTUvhCW6FUZLKhKlFIotcfbcZ1d0dTvvnrfad9c+Vb7ehqkWe3terT0dLKFh+GoOF4zVsAtqOqY2ZyNaPHZwX7jYp/+9/rVB5w1+NWjv/vt1VNb3+HCpPFZjildtLUj+qCjMPU5szxHFKwt5N7p5qGeVG6c70d//fWpEyfXz1xMZ9fPavXoav79j/589hOf/sjJHMvfrSudlTSTyaxHRIIu5syGlloH5ttDsLPkV15u/cXj/zrxxh82v8nMriWA1557LdaOrY2OPfzHcx+756N/W5osfTsditSnoR/mOceQ6IaerfkmXXSdTyfN9j+5eu7vl++7+Js3nzGzbX4svyMyjzx5z/jpx853X/3evUc+9IW7jq98drI0WTo4zKLP85gqhcSmpRun5v+98NybXzv3pysXzQxJDkR6O9lLz96oq0dX8/NP/OPczvb05PKhlVfa7e7rGrsNbbWt06WfXSiPP/v0qZ9c//fOhdWjq/nVv7x689Hb/2lYWyOtry8q8Pnvf/KLJXU/INmZcs2Ov7x+6fRuMexW53bxFmDTeLj03h1ZAAAAAElFTkSuQmCC", x: 158.97, y: 158.41, w: 11.64, h: 15.52 },
			armL: { d: "data:image/png;base64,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", x: 36.75, y: 161.8, w: 76.63, h: 81.97 },
			armR: { d: "data:image/png;base64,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", x: 225.42, y: 161.8, w: 34.92, h: 81.97 },
			greaveL: { d: "data:image/png;base64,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", x: 81.86, y: 267.53, w: 35.89, h: 24.73 },
			greaveR: { d: "data:image/png;base64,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", x: 218.14, y: 269.47, w: 30.07, h: 25.22 },
			footL: { d: "data:image/png;base64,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", x: 62.94, y: 293.72, w: 70.33, h: 14.55 },
			footR: { d: "data:image/png;base64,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", x: 216.2, y: 304.39, w: 47.53, h: 12.61 },
			chest: { d: "data:image/png;base64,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", x: 93.01, y: 141.91, w: 150.35, h: 99.91 },
			legL: { d: "data:image/png;base64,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", x: 70.7, y: 241.82, w: 64.02, h: 54.8 },
			legR: { d: "data:image/png;base64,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", x: 192.92, y: 241.82, w: 70.81, h: 65.47 }
		};

		/** One rig part as an <image>, placed exactly where the reference had it. */
		function sprite(name) {
			const a = ART[name];
			return el("image", {
				href: a.d,
				x: a.x,
				y: a.y,
				width: a.w,
				height: a.h,
				preserveAspectRatio: "none"
			});
		}

		function Eva01(props) {
			const running = props.useSessions(function (s) {
				const id = s.current;
				if (id === undefined) return false;
				const row = s.byId[id];
				return row !== undefined && row.running === true;
			});
			const busy = props.useSessions(function (s) {
				let n = 0;
				for (let i = 0; i < s.ids.length; i += 1) {
					const row = s.byId[s.ids[i]];
					if (row !== undefined && row.running === true) n += 1;
				}
				return n;
			});
			const pending = props.useSessions(function (s) {
				const id = s.current;
				if (id === undefined) return false;
				const row = s.byId[id];
				return row !== undefined && row.pendingInteraction !== undefined;
			});
			const currentId = props.useSessions(function (s) {
				return s.current;
			});

			const [pos, setPos] = react.useState(null);
			const [say, setSay] = react.useState(null);
			const [berserk, setBerserk] = react.useState(false);
			const [alert, setAlert] = react.useState(false);
			const [feed, setFeed] = react.useState(EMPTY_FEED);
			const [blink, setBlink] = react.useState(0);
			const [dragging, setDragging] = react.useState(false);
			const [land, setLand] = react.useState(false);
			const [recoil, setRecoil] = react.useState(false);
			const [act, setAct] = react.useState(null);
			/* The default landing spot is bottom LEFT, and the mirror rule keys off the
			   left half of the viewport — so booting as "right" would flip the pet the
			   first time it is dragged. Start already mirrored instead. */
			const [facing, setFacing] = react.useState("left");
			const [mini, setMini] = react.useState(false);
			const [sound, setSound] = react.useState(true);
			const [sync, setSync] = react.useState(60);
			const [power, setPower] = react.useState(298);
			const [box] = react.useState(function () {
				return {
					prevMood: "boot",
					mood: "idle",
					sound: true,
					err: null,
					/* per-kind timestamp of the last played effect, for sfx throttling */
					last: {},
					timers: new Set()
				};
			});
			/** The pet's own element: needed to clamp a dragged position on resize. */
			const rootRef = react.useRef(null);

			const mood = moodOf({
				berserk: berserk,
				alert: alert,
				op: feed.op,
				running: running,
				busy: busy,
				pending: pending
			});
			box.mood = mood;
			box.sound = sound;

			/** One-shot timer owned by this component; returns its canceller. */
			function later(fn, ms) {
				const id = window.setTimeout(function () {
					box.timers.delete(id);
					fn();
				}, ms);
				box.timers.add(id);
				return function () {
					window.clearTimeout(id);
					box.timers.delete(id);
				};
			}

			/**
			 * Start one discrete action. Returns whether it was accepted, so the
			 * ambient scheduler and `window.__eva01.play` can both tell a refusal
			 * from a play. Refuses an unknown name, a mid-drag request (the body IS
			 * the drag handle), a mood the action is gated out of, and anything a
			 * higher-or-equal priority action is already using the transform for.
			 * @param name - action key in ACTIONS.
			 * @returns true when the action started.
			 */
			function playAction(name) {
				const def = ACTIONS[name];
				if (def === undefined) return false;
				if (box.on === true) return false;
				if (def.moods !== null && def.moods.indexOf(box.mood) < 0) return false;
				const cur = box.act;
				if (cur !== null && cur !== undefined && ACTIONS[cur] !== undefined && ACTIONS[cur].pri >= def.pri) return false;
				if (box.actOff) box.actOff();
				box.act = name;
				setAct(name);
				if (def.sound !== null) sfx(def.sound);
				/* +40ms so the class outlives the animation and never clips its tail. */
				box.actOff = later(function () {
					box.act = null;
					box.actOff = null;
					setAct(null);
				}, def.ms + 40);
				return true;
			}

			/** Lazily create the shared AudioContext; absent Web Audio stays silent. */
			function audio() {
				if (box.audio !== undefined) return box.audio;
				try {
					const AC = window.AudioContext || window.webkitAudioContext;
					if (AC === undefined) return undefined;
					box.audio = new AC();
					return box.audio;
				} catch (error) {
					return undefined;
				}
			}

			/**
			 * Play one named effect. The whole synthesizer lives at module scope
			 * (`playSfx`); this shell only hands it the pet's bag, which carries the
			 * mute flag, the context, and the bus/noise/throttle caches.
			 * @param kind - effect name from `SFX` (unknown names are ignored).
			 */
			function sfx(kind) {
				playSfx(box, kind);
			}

			/**
			 * Start the looping work track. Only one instance can exist; the first call
			 * after boot usually finds the buffer still decoding, so it re-arms once
			 * instead of dropping the music for the whole session.
			 */
			function startBgm() {
				if (typeof box.bgmFile !== "string") return;
				if (box.bgm !== undefined && box.bgm !== null) return;
				const ac = audio();
				if (ac === undefined) return;
				const buffer = loadSample(box, box.bgmFile);
				if (buffer === null || buffer === undefined) {
					if (box.bgmWait) return;
					box.bgmWait = later(function () {
						box.bgmWait = null;
						if (box.mood === "active" || box.mood === "tool") startBgm();
					}, 1200);
					return;
				}
				try {
					const src = ac.createBufferSource();
					src.buffer = buffer;
					src.loop = true;
					const g = ac.createGain();
					g.gain.value = 0.0001;
					src.connect(g);
					g.connect(bus(ac, box));
					src.start();
					const slot = ownOf(box.buffers, box.bgmFile, undefined);
					const level = sampleGainFor(slot === undefined ? 1 : slot.peak, BGM_PEAK_TARGET);
					try {
						g.gain.exponentialRampToValueAtTime(level, ac.currentTime + 0.6);
					} catch (error) {
						g.gain.value = level;
					}
					box.bgm = { src: src, gain: g };
				} catch (error) {
					box.bgm = null;
				}
			}

			/** Fade the work track out over 0.7s and release the node. */
			function stopBgm() {
				const cur = box.bgm;
				if (cur === undefined || cur === null) return;
				box.bgm = null;
				const ac = box.audio;
				try {
					if (ac === undefined || ac === null) {
						cur.src.stop();
						return;
					}
					cur.gain.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + 0.7);
					cur.src.stop(ac.currentTime + 0.75);
				} catch (error) {
					try {
						cur.src.stop();
					} catch (inner) {
						/* already stopped */
					}
				}
			}

			/** Show one speech bubble, replacing any pending hide. */
			function speak(text, ms) {
				setSay(text);
				if (box.sayOff) box.sayOff();
				box.sayOff = later(function () {
					setSay(null);
				}, ms || 4400);
			}

			/** Enter berserk for eight seconds: red eyes, open maw, severed cable, 400% sync. */
			function goBerserk() {
				setBerserk(true);
				setPower(298);
				speak(pick(LINES.berserk), 6400);
				sfx("growl");
				/* The berserk stack, in the order the show plays it: roar, umbilical
				   cut to internal power, AT field. Each is its own synthesized layer
				   rather than one long sting, so a mid-berserk mood change can cut it.
				   The cut plays `unplug` (a falling disconnect), not `power` (a rising
				   power-up): the old call contradicted this very comment. Fixed in T11. */
				later(function () {
					sfx("unplug");
				}, 420);
				/* ...then the switch to the internal battery, kept end-to-end rather than
				   overlapped so the summed peak stays under the overlap cap. */
				later(function () {
					sfx("battery");
				}, 700);
				later(function () {
					sfx("atfield");
				}, 900);
				/* Cable sparks keep firing while the field is up; `spark` is throttled
				   to 150ms internally, so the interval cannot stack into noise. */
				if (box.sOff) box.sOff();
				const sparkId = window.setInterval(function () {
					if (box.mood !== "berserk") return;
					sfx("spark");
				}, 1300);
				box.timers.add(sparkId);
				box.sOff = function () {
					window.clearInterval(sparkId);
					box.timers.delete(sparkId);
				};
				if (box.bOff) box.bOff();
				box.bOff = later(function () {
					setBerserk(false);
					setSync(62);
					if (box.sOff) box.sOff();
					box.sOff = null;
					speak("……刚才的事，我不记得了。", 3400);
					/* T18: the eight-second window closing IS the internal power running out,
					   which is exactly what `shutdown` (pri 5, sound `lifeless`) depicts. */
					playAction("shutdown");
				}, 8000);
			}

			/**
			 * Enter the eight-second angel alert: red field, alarm siren, sync drop.
			 * Driven by a NEW agent error text, so one failure alarms once.
			 */
			function raiseAlert() {
				setAlert(true);
				speak(pick(LINES.alert), 5200);
				sfx("alarm");
				later(function () {
					sfx("atfield");
				}, 260);
				/* A.T. field made visible by the impact: EvaWiki describes the collision
				   flaring as concentric octagons, which `atburst` renders as two square
				   waves locked in a 3:2 ratio. Offset past `atfield` so they read as
				   cause-then-flash instead of one muddy chord. */
				later(function () {
					sfx("atburst");
				}, 520);
				if (box.aOff) box.aOff();
				box.aOff = later(function () {
					setAlert(false);
					/* De-escalation: the falling two-tone is the alarm being cleared. */
					sfx("down");
					speak("使徒歼灭。装甲修复中。", 3400);
				}, 8000);
			}

			react.useEffect(function () {
				return subscribeFeed(props.sessions, currentId, function (folded, first) {
					if (first) box.err = folded.error;
					setFeed(folded);
				});
			}, [props.sessions, currentId]);

			react.useEffect(function () {
				const err = feed.error;
				if (err === null) {
					box.err = null;
					return;
				}
				if (box.err === err) return;
				box.err = err;
				raiseAlert();
			}, [feed.error]);

			react.useEffect(function () {
				return function () {
					for (const id of box.timers) window.clearTimeout(id);
					box.timers.clear();
					const ac = box.audio;
					box.audio = undefined;
					/* Drop the per-context audio caches with the context itself, so a
					   remount rebuilds bus + noise buffer instead of holding dead nodes. */
					box.bus = undefined;
					box.busOf = undefined;
					box.noise = undefined;
					box.noiseOf = undefined;
					box.last = {};
					if (ac !== undefined && ac.close) {
						try {
							ac.close();
						} catch (error) {
							/* already closed */
						}
					}
				};
			}, []);

			/**
			 * Keep a dragged pet inside a shrinking viewport. Only an explicit
			 * position needs clamping — the untouched default is CSS-anchored to the
			 * bottom-left corner and follows the window on its own.
			 */
			react.useEffect(function () {
				function clamp() {
					const node = rootRef.current;
					if (node === null || node === undefined) return;
					const doc = node.ownerDocument.documentElement;
					const maxX = Math.max(4, doc.clientWidth - node.offsetWidth - 4);
					const maxY = Math.max(4, doc.clientHeight - node.offsetHeight - 4);
					setPos(function (prev) {
						if (prev === null) return prev;
						const x = Math.max(4, Math.min(maxX, prev.x));
						const y = Math.max(4, Math.min(maxY, prev.y));
						return x === prev.x && y === prev.y ? prev : { x: x, y: y };
					});
				}
				window.addEventListener("resize", clamp);
				return function () {
					window.removeEventListener("resize", clamp);
				};
			}, []);

			react.useEffect(function () {
				const id = window.setInterval(function () {
					const single = Math.random() < 0.3;
					setBlink(single ? 2 : 1);
					later(function () {
						setBlink(0);
					}, single ? 120 : 155);
				}, 4100);
				return function () {
					window.clearInterval(id);
				};
			}, []);

			react.useEffect(function () {
				const id = window.setInterval(function () {
					const m = box.mood;
					const target = syncTargetOf(m);
					setSync(function (prev) {
						const next = prev + (target - prev) * 0.34 + (Math.random() * 2.4 - 1.2);
						return Math.max(5, Math.min(400, next));
					});
					if (box.mood === "berserk") {
						setPower(function (prev) {
							return prev > 0 ? prev - 1 : 0;
						});
						/* One countdown blip per tick; `count` throttles at 700ms so the
						   0.9s interval always passes and never doubles up. */
						sfx("count");
						/* The S2 Engine drone underneath it. Asked for every tick but
						   throttled to 6s, so it re-arms about every 6.3s and the 1.65s
						   recipe can never overlap itself. */
						sfx("s2");
					} else if (box.mood === "alert") {
						/* Internal-battery countdown: one minute at full power. Asked at
						   0.9s against a 1s throttle, so it lands every other tick
						   (~1.8s) - it nags without turning into a second alarm. */
						sfx("battery");
					}
				}, 900);
				return function () {
					window.clearInterval(id);
				};
			}, []);

			react.useEffect(function () {
				const prev = box.prevMood;
				if (prev === mood) return;
				box.prevMood = mood;
				if (mood === "active" && (prev === "idle" || prev === "pending" || prev === "boot")) {
					speak(pick(LINES.active), 3600);
					sfx("up");
					/* Sync-rate established. `sync` is the graded confirmation ladder
					   (four rising steps) taken from the episode-01 startup callouts. */
					sfx("sync");
				} else if (mood === "pending") {
					/* The one state where the pet needs YOU: distinct rising prompt, not a blip. */
					speak(pick(LINES.pending), 5200);
					sfx("authreq");
				} else if (mood === "idle" && (prev === "active" || prev === "tool")) {
					/* Job finished: resolving cadence + the salute beat wired further down. */
					speak(pick(LINES.done), 4200);
					sfx("taskdone");
				}
				/* Three state-entry sounds that the mood ladder above cannot express,
				   kept as independent `if`s so they can co-fire with the branch chain.
				   All go through `playSfx`, so THROTTLE still rate-limits them. */
				/* MAGI's three-computer majority vote: a tool call is the decision landing. */
				if (mood === "tool" && prev !== "tool") {
					sfx("magi");
					/* Working bubble: OPERATE has its own pool (the tool lines), and until now
					   only ACTIVE spoke on entry, so a session that went straight to a tool
					   call said nothing at all. */
					speak(pick(LINES.tool), 3800);
				}
				/* Umbilical relinked - the HUD reads UMBILICAL LINKED in exactly this state. */
				if (mood === "idle" && (prev === "berserk" || prev === "alert")) sfx("umbilical");
				/* Entry plug flooding with LCL, then main power engaging: the boot
				   ceremony. `prevMood` starts at "boot" and is overwritten above, so
				   this can only ever fire once per page load - no extra flag needed.
				   `power` is the rising power-up sting; it lives here rather than on the
				   berserk umbilical cut, where its rising shape contradicted the action. */
				if (prev === "boot") {
					sfx("lcl");
					later(function () {
						sfx("power");
					}, 620);
				}
				/* One visible beat per mood change, priority-ordered by ACTIONS.pri so a
				   berserk charge cannot be stepped on by a routine salute. */
				if (mood === "berserk") {
					/* The berserk show, in the order the series plays it: charge, roar,
					   A.T. field, then the beating. Each hand-off waits for the previous
					   action to finish, so no two fight over the same transform, and the
					   whole chain (7160ms) still fits inside the 8s berserk window. */
					/* T18: the restraints come off before the scream - that is the order the
					   show plays it. unbind (1400ms) is inserted between charge and roar, so
					   the chain ends at 4560+1800 = 6360ms and still fits the 8s window.
					   beatdown left the chain: adding it here would overrun (8560ms). It is
					   now the counter-attack in the impact handler below. */
					playAction("charge");
					later(function () {
						playAction("unbind");
					}, 1560);
					later(function () {
						playAction("roar");
					}, 2960);
					later(function () {
						playAction("atopen");
					}, 4560);
				} else if (mood === "alert") {
					/* An Angel is on the board: answer it with a weapon, not a head shake.
					   40% pallet gun, 35% prog knife, 25% the old refusal beat. */
					const roll = Math.random();
					/* T18: an Angel on the board now gets four answers plus the old refusal:
					   34% pallet gun, 28% prog knife, 18% A.T. field guard, 12% shiver (the
					   pilot is fourteen), 8% the head shake. */
					playAction(roll < 0.34 ? "gunfire" : roll < 0.62 ? "knifedraw" : roll < 0.8 ? "guard" : roll < 0.92 ? "shiver" : "deny");
				} else if (mood === "tool" || mood === "active") {
					/* Job accepted = launch. A third of the time it is the full sortie. */
					/* T18: 30% full sortie, 45% stomp, 25% one prog-knife swing - a tool call
					   IS the pet cutting into something. */
					const jobRoll = Math.random();
					playAction(jobRoll < 0.3 ? "sortie" : jobRoll < 0.75 ? "stomp" : "slash");
				} else if (mood === "pending") {
					playAction("wave");
				} else if (mood === "idle" && (prev === "active" || prev === "tool")) {
					/* Two completion beats so a busy session does not salute on loop. */
					playAction(Math.random() < 0.45 ? "cheer" : "salute");
				}
			}, [mood]);

			/* T20: read the drop-in directory once per mount. A missing route, a
			   non-JSON answer or an empty directory all leave `box.samples` unset, and
			   every sound stays synthesized - the pet never depends on files existing. */
			react.useEffect(function () {
				if (typeof window.fetch !== "function") return;
				let live = true;
				window.fetch(AUDIO_MANIFEST_URL).then(function (res) {
					return res.ok ? res.json() : Promise.reject(new Error(String(res.status)));
				}).then(function (body) {
					if (!live || body === null || body === undefined) return;
					if (body.ok !== true || !Array.isArray(body.files)) return;
					const mapped = mapSamples(body.files);
					box.samples = mapped.map;
					box.bgmFile = mapped.bgm;
					if (box.mood === "active" || box.mood === "tool") startBgm();
				}).catch(function () {
					/* no audio route (older host) or no directory: stay synthesized */
				});
				return function () {
					live = false;
				};
			}, []);

			/* T20: the work track follows the mood, not a timer. It starts on ACTIVE or
			   OPERATE, stops everywhere else, and the mute toggle kills it too. No
			   cleanup on purpose: an active->tool flip must not restart the music. */
			react.useEffect(function () {
				if (sound === true && (mood === "active" || mood === "tool")) startBgm();
				else stopBgm();
			}, [mood, sound]);

			/* Unmount must not leave a looping buffer playing. */
			react.useEffect(function () {
				return function () {
					stopBgm();
				};
			}, []);

			/* T18: a fresh Angel on the count means the pet just took a hit. Outside
			   berserk that is a recoil (`rebound`, pri 3); inside berserk it answers
			   with the four-punch combo (`beatdown`, pri 4) that used to sit at the end
			   of the chain. Keyed on the angel COUNT, so the first subscription read
			   (which is only a baseline) cannot swing a fist. */
			react.useEffect(function () {
				if (box.angels === undefined) {
					box.angels = feed.angels;
					return;
				}
				const grew = feed.angels > box.angels;
				box.angels = feed.angels;
				if (!grew) return;
				/* T19 escalation. EvaWiki: the Spear penetrates ANY A.T. Field and is
				   what gets thrown when nothing else works - so it comes out on the
				   THIRD standing Angel, not the first. Berserk still answers with fists. */
				playAction(box.mood === "berserk" ? "beatdown" : feed.angels >= 3 ? "lance" : "rebound");
			}, [feed.angels]);

			/* Ambient chatter: a self-re-arming timeout, not an interval, because a fixed
			   period reads as a metronome. 26-46s, re-armed after every attempt
			   (skipped ones included) so berserk cannot starve the schedule. */
			react.useEffect(function () {
				let stopped = false;
				let cancel = null;
				function arm() {
					if (stopped) return;
					cancel = later(function () {
						if (box.mood !== "berserk") {
							speak(pick(LINES[box.mood] || LINES.idle), 4000);
							sfx("blip");
						}
						arm();
					}, 26000 + Math.random() * 20000);
				}
				arm();
				return function () {
					stopped = true;
					if (cancel !== null) cancel();
				};
			}, []);

			/* Idle ambience: a very quiet umbilical hum (peak gain 0.015, the quietest
			   kind shipped) asked for every 20s but throttled to 45s inside `sfx`. */
			react.useEffect(function () {
				const id = window.setInterval(function () {
					if (box.mood === "idle") sfx("hum");
				}, 20000);
				return function () {
					window.clearInterval(id);
				};
			}, []);

			/* The biomechanical heartbeat under the breathe loop. Berserk gets one per
			   tick (1.5s asked against a 1.4s throttle, so every tick lands) and the
			   pulse races; calm moods pass a 35% gate instead, averaging a beat every
			   ~4s so it stays an accent rather than a metronome. Skipped during
			   `alert`, where the battery countdown already owns the low end. */
			react.useEffect(function () {
				const id = window.setInterval(function () {
					const m = box.mood;
					if (m === "berserk") { sfx("pulse"); sfx("plate"); }
					else if (m !== "alert" && Math.random() < 0.35) sfx("pulse");
				}, 1500);
				return function () {
					window.clearInterval(id);
				};
			}, []);

			/* Ambient idle breaks: the thing that makes a pet look alive instead of
			   looping. Re-armed after every attempt (refusals included) so a busy
			   stretch of moods cannot starve the schedule. 7-18s per the desk-pet
			   survey in SFX_T2_RESEARCH.md §1.4. */
			react.useEffect(function () {
				let stopped = false;
				let cancel = null;
				function arm() {
					if (stopped) return;
					cancel = later(function () {
						const pool = idlePool(box.mood);
						if (pool.length > 0) playAction(pool[Math.floor(Math.random() * pool.length)]);
						arm();
					}, 7000 + Math.random() * 11000);
				}
				arm();
				return function () {
					stopped = true;
					if (cancel) cancel();
				};
			}, []);

			/* Say hello once, late enough that the entrance transition has settled. */
			react.useEffect(function () {
				const off = later(function () {
					playAction("wave");
				}, 900);
				return off;
			}, []);

			/* Programmable trigger, for verification rather than for the UI: an
			   automated check cannot wait out a random idle break. Read-only with
			   respect to persistent state — the action ends and the mood loop resumes. */
			react.useEffect(function () {
				if (typeof window === "undefined") return undefined;
				window.__eva01 = {
					play: function (name) {
						return playAction(name);
					},
					actions: ACTION_NAMES.slice(),
					state: function () {
						return { mood: box.mood, act: box.act === undefined ? null : box.act, drag: box.on === true };
					}
				};
				return function () {
					if (window.__eva01 !== undefined) delete window.__eva01;
				};
			}, []);

			function onPointerDown(e) {
				if (e.button !== undefined && e.button !== 0) return;
				const node = e.currentTarget;
				const r = node.getBoundingClientRect();
				const ac = audio();
				if (ac !== undefined && ac.state === "suspended" && ac.resume) {
					try {
						ac.resume();
					} catch (error) {
						/* resume rejected: stay silent */
					}
				}
				sfx("grab");
				/* Leather-bag foley, per Khara: the suit creaks before the servos spin. */
				sfx("plugsuit");
				box.node = node;
				box.on = true;
				box.moved = false;
				box.sx = e.clientX;
				box.sy = e.clientY;
				box.dx = e.clientX - r.left;
				box.dy = e.clientY - r.top;
				setPos({ x: r.left, y: r.top });
				if (node.setPointerCapture) node.setPointerCapture(e.pointerId);
				e.preventDefault();
			}

			function onPointerMove(e) {
				if (!box.on) return;
				const node = box.node;
				const doc = node.ownerDocument.documentElement;
				const w = node.offsetWidth;
				let x = e.clientX - box.dx;
				let y = e.clientY - box.dy;
				x = Math.max(4, Math.min(doc.clientWidth - w - 4, x));
				y = Math.max(4, Math.min(doc.clientHeight - node.offsetHeight - 4, y));
				if (!box.moved && Math.abs(e.clientX - box.sx) + Math.abs(e.clientY - box.sy) > 4) {
					box.moved = true;
					setDragging(true);
				}
				/* Servo whine while it is carried. `servo` throttles at 400ms, so a
				   pointermove storm cannot turn this into a drone. */
				if (box.moved) sfx("servo");
				setFacing(x + w / 2 < doc.clientWidth / 2 ? "left" : "right");
				setPos({ x: x, y: y });
			}

			/** Settle a pointer sequence: a real drag lands, a still pointer is a tap. */
			function endDrag(onClick) {
				if (!box.on) return;
				box.on = false;
				if (box.moved) {
					setDragging(false);
					setLand(true);
					sfx("thud");
					if (box.lOff) box.lOff();
					box.lOff = later(function () {
						setLand(false);
					}, 440);
					return;
				}
				setDragging(false);
				onClick();
			}

			function onTap() {
				const now = Date.now();
				if (now - (box.lastTap || 0) < 360) {
					box.lastTap = 0;
					goBerserk();
					return;
				}
				box.lastTap = now;
				setRecoil(true);
				if (box.rOff) box.rOff();
				box.rOff = later(function () {
					setRecoil(false);
				}, 280);
				sfx("poke");
				speak(pick(LINES[mood] || LINES.idle));
				sfx("blip");
				if (Math.random() < 0.34) playAction("nod");
			}

			/* Default landing spot: bottom LEFT. The sidebar panel is fixed to the
			   right edge and 413px wide, so a right-anchored default parks the pet
			   under it — visible only because the portal layer now outranks it, but
			   still covering the panel's content. Bottom-left is clear of both the
			   panel and its top-right toggle cluster. */
			const style = pos ? {
				left: pos.x + "px",
				top: pos.y + "px"
			} : {
				left: "24px",
				bottom: "84px"
			};

			let cls = "eva01-root is-" + mood;
			if (blink === 1) cls += " is-blink";
			if (blink === 2) cls += " is-blinkl";
			if (dragging) cls += " is-drag";
			if (land) cls += " is-land";
			if (recoil) cls += " is-recoil";
			if (act !== null) cls += " is-act-" + act;
			if (facing === "left") cls += " is-left";

			const handlers = {
				onPointerDown: onPointerDown,
				onPointerMove: onPointerMove,
				onPointerCancel: function () {
					endDrag(function () {});
				}
			};

			if (mini) {
				return el(
					"div",
					Object.assign({
						className: cls,
						ref: rootRef,
						style: Object.assign({ width: "44px" }, style),
						title: "EVA-01 待机 · 点击展开"
					}, handlers, {
						onPointerUp: function () {
							endDrag(function () {
								setMini(false);
								speak("初号机，再次启动。", 3000);
								sfx("up");
							});
						}
					}),
					el(
						"div",
						{ className: "eva01-orb" },
						el(
							"svg",
							{ width: 28, height: 28, viewBox: "0 0 22 22" },
							el("polygon", { points: "11,1.4 14.8,6.4 7.2,6.4", fill: "#6fd44f" }),
							el("path", { d: "M4,12.4 L4,8 Q4,4.4 11,4.4 Q18,4.4 18,8 L18,12.4 Z", fill: "#5e369c" }),
							el("path", { d: "M4.2,7.4 L17.8,7.4 L17,12.6 L5,12.6 Z", fill: "#1b0f2a" }),
							el("ellipse", { className: "eva01-eye eva01-eyeL", cx: 132.69, cy: 92.94, rx: 8.05, ry: 7.66 }),
							el("ellipse", { className: "eva01-eye eva01-eyeR", cx: 196.68, cy: 92.93, rx: 7.98, ry: 7.46 }),
							el("path", { d: "M5,12.4 L17,12.4 L15.6,17 Q11,19.2 6.4,17 Z", fill: "#dfe4ec" })
						)
					)
				);
			}

			/* --- Unit-01, rendered FROM THE REFERENCE ARTWORK. The body is reference.png
			   cut into 16 rig parts along seams found by pixel evidence (row run-length
			   gaps and colour-family blobs, see pet-ref/slice-rig.py). The cuts form a
			   partition: their union equals the traced body mask exactly - 0 pixels lost,
			   0 invented - so silhouette, palette and proportions are the reference's own
			   (227.68 x 291 units, aspect 0.782) instead of hand-retyped guesses.
			   Eyes stay vector over an inpainted socket so mood colour, glow and blink
			   keep working; the umbilical stays vector because it has to flex.
			   Joints used by the CSS transform-origins:
			     head 150,122.7 / jaw 162.8,122.7 / chest 168.6,241.6 / inner 150,317
			     armL 112,166 / armR 227,166 / legL 104,241.6 / legR 228,241.6
			     pylonL 105,142 / pylonR 220,142 / finL 115.2,69.5 / finR 228.3,69
			     greaveL 100,267.2 / greaveR 233,269.1 / footL 98,293.3 / footR 240,304
			     core 165,166.2 --- */

			/* Mouth cavity behind the jaw plate: hidden while the jaw is closed, exposed
			   the instant CSS swings `eva01-jaw` down. */
			const maw = berserk
				? part("M118,132 L212,132 L205,155 Q163,172 121,155 Z", "#170a1e")
				: part("M122,134 L208,134 L201,149 Q163,158 124,149 Z", "#170b23");

			const jaw = el(
				"g",
				{ className: "eva01-jaw" },
				sprite("jaw"),
				/* T17 fangs, counted off image B: 4 long upper canines, 6 shorter lower
				   ones, and a fine serration strip behind them. The old single zig-zag
				   path could not express two rows of different length. */
				berserk ? el(
					"g",
					{ className: "eva01-fangs" },
					el("path", { d: "M122,137 L206,137 L206,140 L200,146 L194,140 L188,146 L182,140 L176,146 L170,140 L164,146 L158,140 L152,146 L146,140 L140,146 L134,140 L128,146 L122,140 Z", fill: "#e9edf5", opacity: 0.45 }),
					el("polygon", { points: "124.5,133 135.5,133 130,157", fill: "#f4f7fc" }),
					el("polygon", { points: "146.5,133 157.5,133 152,156", fill: "#f4f7fc" }),
					el("polygon", { points: "170.5,133 181.5,133 176,157", fill: "#f4f7fc" }),
					el("polygon", { points: "192.5,133 203.5,133 198,155", fill: "#f4f7fc" }),
					el("polygon", { points: "122,164 130,164 126,151", fill: "#eef1f7" }),
					el("polygon", { points: "136,166 144,166 140,152", fill: "#eef1f7" }),
					el("polygon", { points: "150,168 158,168 154,153", fill: "#eef1f7" }),
					el("polygon", { points: "164,168 172,168 168,153", fill: "#eef1f7" }),
					el("polygon", { points: "178,166 186,166 182,152", fill: "#eef1f7" }),
					el("polygon", { points: "192,164 200,164 196,151", fill: "#eef1f7" })
				) : null
			);

			/* The umbilical is the one part that must not be a rigid sprite - it flexes.
			   A nested translate keeps the hand-authored curve while moving its socket to
			   the new shoulder line; CSS animates the OUTER group, so the two transforms
			   never fight over the same element. */
			const CABLE = "M236,150 C256,162 260,186 254,206 C248,226 242,244 240,262";
			const cable = el(
				"g",
				{ className: "eva01-cablewrap" },
				el(
					"g",
					{ transform: "translate(0,0)" },
					berserk ? el("path", { d: "M236,150 C252,160 258,176 256,190", stroke: "#3d4353", strokeWidth: 13, fill: "none", strokeLinecap: "round" }) : null,
					berserk ? el("path", { d: "M236,150 C252,160 258,176 256,190", stroke: "#c4ccda", strokeWidth: 13, fill: "none", strokeDasharray: "4 8" }) : null,
					berserk ? el("polygon", { className: "eva01-spark", points: "254,186 266,174 259,196 266,204 244,208 252,192" }) : null,
					berserk ? el("polygon", { className: "eva01-spark", points: "248,202 238,220 250,214 243,232 260,212 250,208" }) : null,
					berserk ? null : el("path", { d: CABLE, stroke: "#3d4353", strokeWidth: 14, fill: "none", strokeLinecap: "round" }),
					berserk ? null : el("path", { d: CABLE, stroke: "#9aa2b2", strokeWidth: 14, fill: "none", strokeDasharray: "2.5 11", opacity: 0.5 }),
					berserk ? null : el("path", { d: "M248,192 L262,197", stroke: "#1c202a", strokeWidth: 19, fill: "none", strokeLinecap: "round" }),
					berserk ? null : el("path", { d: "M250,193 L260,196", stroke: "#3f9c3f", strokeWidth: 15, fill: "none", strokeLinecap: "round" }),
					berserk ? null : el("path", { className: "eva01-flow", d: CABLE })
				)
			);

			/* T17 berserk tail. Image B grows one from the lower back, black organic
			   tissue (measured median #15151a over 28% of the body), curving down and
			   out. It is a filled vector, not a slice - the reference sheet has none. */
			const tail = berserk
				? el(
					"g",
					{ className: "eva01-tail" },
					el("path", { d: "M203,246 C233,250 261,268 273,299 C265,304 255,300 249,290 C238,271 224,259 200,257 Z", fill: "#15151a", stroke: OUTLINE, strokeWidth: 1.6 }),
					el("path", { d: "M209,252 C232,257 253,272 264,295", stroke: "#2f2f3a", strokeWidth: 3, fill: "none", strokeDasharray: "5 6" })
				)
				: null;

			const pylonFar = el("g", { className: "eva01-pylonL" }, sprite("pylonL"));
			const pylonNear = el("g", { className: "eva01-pylonR" }, sprite("pylonR"));

			/* Legs carry their own greave and foot groups, so knee flex and foot roll
			   ride along with the leg instead of drifting off it. */
			const legFar = el(
				"g",
				{ className: "eva01-legL" },
				sprite("legL"),
				el("g", { className: "eva01-greaveL" }, sprite("greaveL")),
				el("g", { className: "eva01-footL" }, sprite("footL"))
			);
			const legNear = el(
				"g",
				{ className: "eva01-legR" },
				sprite("legR"),
				el("g", { className: "eva01-greaveR" }, sprite("greaveR")),
				el("g", { className: "eva01-footR" }, sprite("footR"))
			);

			const armFar = el("g", { className: "eva01-armL" }, sprite("armL"));
			/* Right arm carries the two props. They live inside the arm group so the arm's
			   own rotation swings them, and CSS keeps them at opacity 0 until their
			   action runs (see the eva01-rifle / eva01-knife rules). Geometry is
			   hand-authored: the reference sheet has no weapons to slice. */
			const armNear = el(
				"g",
				{ className: "eva01-armR" },
				sprite("armR"),
				/* Pallet rifle: boxy receiver from the fist up across the chest, dark
				   body with a lit top rib, muzzle block and a flash that only shows on
				   the three firing frames. */
				el(
					"g",
					{ className: "eva01-rifle" },
					el("polygon", { points: "237,241 246,233 190,192 181,200", fill: "#3a3f4c", stroke: OUTLINE, strokeWidth: 2 }),
					el("polygon", { points: "236,236 243,230 196,196 190,201", fill: "#6d7484", opacity: 0.55 }),
					el("polygon", { points: "181,200 190,192 182,185 173,193", fill: "#23262f", stroke: OUTLINE, strokeWidth: 2 }),
					el("polygon", { points: "228,232 237,240 231,247 222,239", fill: "#2b2f3a", stroke: OUTLINE, strokeWidth: 1.8 }),
					el("polygon", { className: "eva01-flash", points: "173,193 152,178 160,195 148,203 172,204", fill: "#ffe9a8" })
				),
				/* Progressive knife: short vibrating blade, stowed in the shoulder pylon
				   and drawn by the knifedraw action. */
				el(
					"g",
					{ className: "eva01-knife" },
					el("polygon", { points: "245,232 251,206 256,207 252,234", fill: "#9aa6bb", stroke: OUTLINE, strokeWidth: 1.8 }),
					el("polygon", { points: "246,231 250,209 252,209 249,232", fill: "#dfe6f2", opacity: 0.8 }),
					el("polygon", { points: "243,233 253,236 250,243 241,240", fill: "#2b2f3a", stroke: OUTLINE, strokeWidth: 1.8 })
				),
				/* Spear of Longinus (T19). EvaWiki: "a long red bident on a scale matching
				   the size of an Evangelion", structure "double-helical". So: one long red
				   shaft from the fist across the body, two helix strands bowing to either
				   side of it, and TWO tines at the tip - not a single point. Reds are
				   measured inside the weapon blobs of the user reference photo (median
				   #7b2130, lit percentile #ab5b55), not guessed. */
				el(
					"g",
					{ className: "eva01-lance" },
					el("path", { d: "M252,258 L285,86", stroke: "#7b2130", strokeWidth: 7, strokeLinecap: "round", fill: "none" }),
					el("path", { d: "M252,258 Q292,176 285,86", stroke: "#d98a80", strokeWidth: 3, fill: "none", opacity: 0.95 }),
					el("path", { d: "M252,258 Q245,167 285,86", stroke: "#4a0f1c", strokeWidth: 3, fill: "none", opacity: 0.95 }),
					el("path", { d: "M285,86 L272,52", stroke: "#7b2130", strokeWidth: 5.5, strokeLinecap: "round", fill: "none" }),
					el("path", { d: "M285,86 L298,58", stroke: "#7b2130", strokeWidth: 5.5, strokeLinecap: "round", fill: "none" }),
					el("polygon", { className: "eva01-lancetip", points: "272,52 277,66 294,62 298,58 285,62", fill: "#ffd9d0", opacity: 0.75 })
				)
			);

			/* Head group: skull sprite, the two lateral fins as their own animatable
			   groups, the vector eyes over the sockets the slicer inpainted, then the
			   cavity and the jaw plate on top. */
			const head = el(
				"g",
				{ className: "eva01-head" },
				sprite("head"),
				/* T17 berserk horn. The head slice starts at y=26 and the face centre is
				   x=164.7 (eye midpoint), so the horn is rooted at 35 and rises to 3 -
				   inside the viewBox, above the crown, purple body with the blue tip
				   image B shows. */
				berserk ? el(
					"g",
					{ className: "eva01-horn" },
					el("polygon", { points: "164.7,3 174,35 155.4,35", fill: "#463c75", stroke: OUTLINE, strokeWidth: 2 }),
					el("polygon", { points: "164.7,3 169.4,17 160,17", fill: "#3244b8" })
				) : null,
				el("g", { className: "eva01-finL" }, sprite("finL")),
				el("g", { className: "eva01-finR" }, sprite("finR")),
				el("ellipse", { className: "eva01-eye eva01-eyeL", cx: 132.99, cy: 93.2, rx: 8.02, ry: 7.64 }),
				el("ellipse", { className: "eva01-eye eva01-eyeR", cx: 196.77, cy: 93.19, rx: 7.95, ry: 7.43 }),
				el("ellipse", { className: "eva01-shine", cx: 130.09, cy: 89.54, rx: 2.6, ry: 1.5 }),
				el("ellipse", { className: "eva01-shine", cx: 194.08, cy: 89.53, rx: 2.6, ry: 1.5 }),
				/* T17: image B reads the berserk eye as a narrow triangle with a red
				   vertical vein. The round sockets stay (they own the glow and the
				   blink transform) and are dimmed by CSS so the slit dominates. */
				berserk ? el("polygon", { className: "eva01-eyeslit", points: "123,87.5 143,93.2 123,98.9" }) : null,
				berserk ? el("polygon", { className: "eva01-eyeslit", points: "206,87.5 186,93.2 206,98.9" }) : null,
				berserk ? el("polygon", { className: "eva01-eyevein", points: "131.7,86 133.7,86 133.2,100.4 132.2,100.4" }) : null,
				berserk ? el("polygon", { className: "eva01-eyevein", points: "195.8,86 197.8,86 197.3,100.4 196.3,100.4" }) : null,
				maw,
				jaw
			);

			const torso = el(
				"g",
				{ className: "eva01-chest" },
				sprite("chest"),
				el("g", { className: "eva01-core" }, sprite("core"))
			);

			const figure = el(
				"svg",
				{ className: "eva01-figure", width: 240, height: 272, viewBox: "0 0 300 340" },
				DEFS,
				el("ellipse", { className: "eva01-aura", cx: 150, cy: 171, rx: 146, ry: 166 }),
				el("polygon", { className: "eva01-hex", points: "150,25 258,105 258,235 150,315 42,235 42,105" }),
				el("polygon", { className: "eva01-hex h2", points: "150,25 258,105 258,235 150,315 42,235 42,105" }),
				/* T17: a third, inner barrier ring. Neither reference image contains an
				   A.T. field (checked twice by vision and by pixel stats), so the layered
				   hexagon barrier follows the show, not these images. */
				el("polygon", { className: "eva01-hex h3", points: "150,60 228,116 228,224 150,280 72,224 72,116" }),
				el("ellipse", { className: "eva01-shadow", cx: 150, cy: 322, rx: 74, ry: 7 }),
				el(
					"g",
					{ className: "eva01-inner" },
					el(
						"g",
						{ className: "eva01-hunch" },
					tail,
					cable,
					armFar,
					pylonFar,
					legFar,
					legNear,
					torso,
					armNear,
					pylonNear,
					head,
					/* Impact sparks for the beatdown combo: ground level in front of the
					   pet, outside the arm groups so they do not swing with the fists. */
					el(
						"g",
						{ className: "eva01-hit" },
						el("polygon", { points: "150,268 168,250 160,270 176,276 148,282 158,272", fill: "#ffd9a0" }),
						el("polygon", { points: "182,258 196,244 190,262 204,266 178,272 186,262", fill: "#fff2c8", opacity: 0.85 })
					),
					el("rect", { className: "eva01-scan", x: 34, y: 0, width: 232, height: 5, rx: 2 })
					)
				)
			);

			const hud = el(Hud, {
				mood: mood,
				sync: sync,
				power: power,
				busy: busy,
				feed: feed
			});

			return el(
				"div",
				Object.assign({
					className: cls,
					ref: rootRef,
					style: style,
					title: "拖动移动 · 单击对话 · 双击暴走"
				}, handlers, {
					onPointerUp: function () {
						endDrag(onTap);
					}
				}),
				say === null ? null : el(
					"div",
					{ className: "eva01-wrap" },
					el("div", { className: "eva01-bubble" }, say, el("div", { className: "eva01-caret" }))
				),
				el(
					"div",
					{ className: "eva01-tools" },
					el("button", {
						className: sound ? "eva01-btn" : "eva01-btn is-off",
						type: "button",
						title: sound ? "关闭音效" : "开启音效",
						onPointerDown: function (e) {
							e.stopPropagation();
						},
						onClick: function (e) {
							e.stopPropagation();
							const next = !sound;
							setSound(next);
							box.sound = next;
							if (next) {
								audio();
								sfx("up");
							}
						}
					}, sound ? "♪" : "×"),
					el("button", {
						className: "eva01-btn",
						type: "button",
						title: "收起",
						onPointerDown: function (e) {
							e.stopPropagation();
						},
						onClick: function (e) {
							e.stopPropagation();
							setMini(true);
							setSay(null);
						}
					}, "–")
				),
				el("div", { className: "eva01-flip" }, el("div", { className: "eva01-stage" }, figure)),
				hud
			);
		}
		//#endregion

		//#region plugin
		/**
		 * Required services: `slots` for the overlay cell, `sessions` for the
		 * conversation feed behind the TOOL counter and the angel alert. Both are
		 * core web services, so declaring them keeps the pet from mounting before
		 * the feed exists; the component still degrades to the plain sync HUD when
		 * a host supplies no sessions service.
		 */
		const inject = ["slots", "sessions"];
		/** Class of the body-level layer the pet is portalled into. */
		const PORTAL_CLASS = "eva01-portal";
		/**
		 * Create the body-level layer. Returns null — not an error — on any host
		 * that has no usable `document.body` (the no-browser smoke test), which
		 * makes the caller fall back to rendering in the slot cell.
		 * @returns the layer element, or null when one cannot be created.
		 */
		function makePortalHost() {
			if (typeof document === "undefined" || document === null) return null;
			const body = document.body;
			if (body === undefined || body === null || typeof body.appendChild !== "function") return null;
			try {
				const node = document.createElement("div");
				node.className = PORTAL_CLASS;
				if (node.dataset !== undefined) node.dataset.plugin = PLUGIN_ID;
				body.appendChild(node);
				return node;
			} catch (error) {
				return null;
			}
		}
		/**
		 * Tier-2 mount: render the pet into the body-level layer through a SECOND
		 * React root, for a host whose react-dom exposes `createRoot` but not
		 * `createPortal`. Occupies its own slot cell with nothing.
		 * @param props - `host` layer element and the `tree` to render into it.
		 */
		function SecondRoot(props) {
			const held = react.useRef(null);
			react.useEffect(function () {
				const root = reactDom.createRoot(props.host);
				held.current = root;
				return function () {
					held.current = null;
					/* Unmounting a root while React is already rendering the parent is
					   an error; hand it to the next macrotask instead. */
					window.setTimeout(function () {
						try {
							root.unmount();
						} catch (error) {
							/* already torn down */
						}
					}, 0);
				};
			}, [props.host]);
			react.useEffect(function () {
				const root = held.current;
				if (root !== null && root !== undefined) root.render(props.tree);
			});
			return null;
		}
		/**
		 * Put the pet where it can actually be seen. Three tiers, each a working
		 * pet: a React portal into the body-level layer (one tree, one reconciler,
		 * the slot's context intact), a second React root in that same layer, or —
		 * with no layer and no react-dom — the original in-place render.
		 * @param tree - the pet element.
		 * @param host - the body-level layer, or null.
		 */
		function mountPet(tree, host) {
			if (host === null || host === undefined) return tree;
			if (reactDom === undefined || reactDom === null) return tree;
			if (typeof reactDom.createPortal === "function") return reactDom.createPortal(tree, host);
			if (typeof reactDom.createRoot === "function") return el(SecondRoot, { host: host, tree: tree });
			return tree;
		}
		/**
		 * Client plugin body: own the stylesheet, own the body-level portal layer,
		 * and take one `shell.overlay` cell. The cell still governs the pet's
		 * lifecycle and supplies its props; only the DOM moves out, because the
		 * cell's ancestor stacking context (z-index:20) is below the sidebar panel
		 * (z-index:50) and no z-index on the pet itself can win from inside it.
		 * The overlay entry closes over the sessions service — `shell.overlay` is
		 * root-scoped, so its standard props carry the session LIST but no session
		 * face, and the pet resolves the current session's assembly itself.
		 * @param ctx - client root context.
		 */
		function apply(ctx) {
			ctx.effect(() => insertStyles(), "eva-unit01: stylesheet");
			const host = makePortalHost();
			ctx.effect(() => () => {
				if (host !== null && host !== undefined && typeof host.remove === "function") host.remove();
			}, "eva-unit01: portal layer");
			const sessions = typeof ctx.get === "function" ? ctx.get("sessions") : undefined;
			/**
			 * Overlay entry: standard props plus the resolved sessions service,
			 * rendered into the body-level layer.
			 * @param props - shell.overlay standard props.
			 */
			function Eva01Overlay(props) {
				return mountPet(el(Eva01, Object.assign({}, props, { sessions: sessions })), host);
			}
			ctx.slots.inject("shell.overlay", () => ctx.slots.register({
				name: "shell.overlay",
				id: "eva-unit01",
				order: 40
			}, Eva01Overlay));
		}
		//#endregion

		exports.Eva01 = Eva01;
		exports.Hud = Hud;
		exports.apply = apply;
		exports.inject = inject;
		exports.readFeed = readFeed;
		exports.feedSig = feedSig;
		exports.subscribeFeed = subscribeFeed;
		exports.ACTIONS = ACTIONS;
		exports.ACTION_NAMES = ACTION_NAMES;
		exports.idlePool = idlePool;
		exports.playSfx = playSfx;
		/* T21 sample layer, exported so tests/sample-layer.mjs can drive the file
		   path without a browser: levelling helpers plus the manifest mapper. */
		exports.playSample = playSample;
		exports.mapSamples = mapSamples;
		exports.peakOfBuffer = peakOfBuffer;
		exports.sampleGainFor = sampleGainFor;
		exports.SAMPLE_PEAK_TARGET = SAMPLE_PEAK_TARGET;
		exports.SAMPLE_GAIN_MAX = SAMPLE_GAIN_MAX;
		exports.BGM_PEAK_TARGET = BGM_PEAK_TARGET;
		exports.SAMPLE_ALIAS = SAMPLE_ALIAS;
		exports.SFX = SFX;
		exports.SFX_KINDS = SFX_KINDS;
		exports.SFX_ALIAS = SFX_ALIAS;
		exports.GAIN_CAP = GAIN_CAP;
		exports.BUS_GAIN = BUS_GAIN;
		exports.THROTTLE = THROTTLE;
		exports.moodOf = moodOf;
		exports.labelOf = labelOf;
		exports.syncTargetOf = syncTargetOf;
		exports.mountPet = mountPet;
		exports.makePortalHost = makePortalHost;
		exports.PORTAL_CLASS = PORTAL_CLASS;
		return module.exports;
	}
});
