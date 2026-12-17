---
name: style-trois-coups-16-9
description: Cinematic "Trois Coups" motion design in 16:9 (1920x1080) or vertical 9:16 (1080x1920), 60 fps, HyperFrames, validated on 2026-12-17 with the "Le Raconteur v3" video. One single dark night-blue set lit by a moving halo, glass UI objects that arrive in 3D perspective and come into focus, words that arrive one by one on the voice, long sentences filmed in a camera travelling then a pull-back that reveals everything, forward transitions (light orb, whip pan, dive into an object), a soft music bed plus one short dry UI sound per visible action, and an ending with the profile photo cut 1 to 2 s after the last line. Works for ANY subject: write the script, generate the Gemini voice, build scenes with the tc16 engine, render. Use it whenever Dieuvit asks for a Trois Coups video in 16:9, "TC 16:9", "style TC cinéma", "comme la vidéo du Raconteur v3", "même style que la v3", a horizontal / YouTube / landscape motion design video in the Trois Coups look, the same dark cinematic style in vertical 9:16 ("TC cinéma en 9:16", "comme le test vertical", TikTok / Reels / Shorts in this look), or "recrée ce style sur tel sujet", even if he does not name the skill. For the older vertical Trois Coups with lavender backgrounds and white cards, use `style-trois-coups`; for any other motion design, `video-plan-continu` stays the default.
---

# Style Trois Coups cinéma (16:9 or 9:16)

Answer Dieuvit in French, short sentences, no em dash or en dash. Instructions below are in English on purpose (better understood by agents).

The look and motion are inspired by the Trois Coups agency; never put their name, logo, texts or footage in a video. Every video gets its own script, voice and objects.

## The 12 rules (all came from Dieuvit's corrections, keep every one)

1. **One set only.** Dark night blue (`#070914` to `#0b0f22`) for the whole video, lit by a halo that follows the important object. No lavender, royal blue or white backgrounds in between (that looks like slides).
2. **Light, not flat UI.** Glass objects (`.glass`), glowing edges, sparks when something closes or gets ticked, dotted violet wave band, comet arc, thin smoke lines.
3. **3D camera.** Objects arrive tilted in perspective (`perspective(1500px) rotateY/rotateX`) and blurred, then straighten and come into focus (rack focus). The camera always drifts or pushes forward; nothing is ever frozen.
4. **Words on the voice.** Each word arrives blurred and lavender, then sharp and white (`TC.phrase` + `TC.wordFrame`). Keywords: `*mot*` (bright lavender), `_mot_` (underlined), `[mot]` (glowing capsule). 2 lines max per phrase, big text (92 to 150 px).
5. **Travelling sentences.** At least one long sentence per video is filmed as a camera travelling that follows the word being said, then the camera pulls back to show the whole sentence with its objects (`TC.travel`). Objects under the text are out of focus during the travelling and sharp after the pull-back.
6. **Directional motion blur ONLY on transitions** (orb, whip pan, dive, side entrance before the first word). Never blur or stretch a text while it is being read. Do not add `tmix` after rendering: it doubles the words during fast travellings.
7. **Forward transitions.** Each plan is born from the previous one: cards shrink into dots that merge into a light orb, a whip pan ends in an orb, the camera dives into an object (a node, a check badge) to enter the next plan.
8. **Sound: one short dry sound per visible action** (scroll tick, counter, bar rising, check, toggle, chip, icon, cursor click). Whooshes only on transitions. Chimes rare and low (gain 0.03 max). A soft continuous music bed with a light pulse, 10 to 12 dB under the voice (measure it). Light reverb, the bed ducks under the voice.
9. **End 1 to 2 s after the last line.** Ending: profile photo in a rotating ring, "+" that becomes a check, a cursor that clicks "S'abonner", then a short fade. No 3 to 4 s of floating music.
10. **Voice: one Gemini request for the whole script** (free quota ~10 a day), soft or matching voice chosen with Dieuvit, short French style instruction (it is read aloud: `voice.py` cuts it).

11. **New pictures for every text.** The skill gives rules, not scenes. Never paste the scenes of an example (photos, feed walls, cards) onto a new script: Dieuvit rejected it (« ce que tu dis, c'est pas ce qui se passe dans la vidéo »). For each sentence, invent the object that SHOWS what the voice says (« des chiffres s'animent » = a counter that rolls; « rien n'a été filmé » = a REC that switches off and « 0 image filmée »). No stock photos unless the text is about them.
12. **Rhythm: 2 to 3 plans per 5 s.** A new plan (or a strong camera move: push to a detail, travelling from object to object, pull-back) about every 2 s, a small action every 0.5 to 1 s inside each plan, and the camera never stops. One plan held 5 s, even with a drifting camera, fails the motion check.

## Files

| Path | What it is |
|---|---|
| `template/` | Starter project: `index.html` (15 s demo of the 5 key gestures), `assets/lib/tc16-engine.js`, GSAP, Inter font, `son/cues.py` (sound sheet), `hyperframes.json` |
| `template/assets/lib/tc16-engine.js` | The engine (API below). Do not fork it per video; add helpers in the project page |
| `examples/test-9x16/` | Vertical 9:16 test (12 s): phone dive with REC push-in, stacked cards crossed and struck in red with a vertical travelling, converging particles then burst |
| `examples/pouvoir-30s/` | Second validated base (2026-12-17, « ça va mieux »): 30 s of « Le pouvoir du motion design », every plan built for its sentence. Read it for: screen-in-screen loop (`screenK`: we dive into a screen at the start and pull back out of it at the end), REC push-in camera (`#cam`), cards crossed in red with a travelling, particles converging then bursting (« tout prend vie »), 4 zones filmed with whip pans then a pull-back to a 2x2 grid (typing text, morphing shapes `shapePath`, rolling counter + bars, an illustration drawn stroke by stroke that flies away), zones orbiting a crossed clapperboard, light orb + « motion design » capsule, live mini-cards around the screen |
| `examples/raconteur-v3/` | The validated 40 s video: `index.html` (all scenes, written before the engine existed, read it for scene ideas and timings), `cues.py` (351 sounds), `script.txt` |
| `scripts/voice.py` | Gemini TTS + cut of the spoken instruction + pauses between sentences + word times per sentence (`times.json`) |
| `scripts/mix.sh` | Voice + sound sheet -> `assets/mix.wav` at -14 LUFS, bed ducking, reverb |
| `scripts/snap.js`, `scripts/grid.sh` | Key frame screenshots and a 3-column contact sheet (reports page errors and missing word times) |
| `scripts/render.sh`, `scripts/concat.sh` | HyperFrames render at 60 fps (optimized capture, optional start/end), encode (no tmix), black frame check; join parts |

`SK` = `~/.claude/skills/style-trois-coups-16-9`.

## Workflow

0. **Ask first** (rule of Dieuvit): subject, audience, voice (gender, tone), music bed yes/no, ending (profile photo or brand), length. Propose, do not decide. Read `~/second-cerveau/context/preferences.md` and `lecons.md` before any video.
1. **Script.** Short sentences (one idea, one object each), 40 to 60 s. Numbers written in words. Show it to Dieuvit if he has not given it.
2. **Project.** `cp -r SK/template ~/Videos/<name>` (the profile photo of Le Raconteur is already in `assets/img/profil.jpg`).
3. **Voice.**
   ```bash
   ~/.venvs/whisper/bin/python SK/scripts/voice.py --script voix/script.txt --out voix --voice Achernar --style "Lis doucement, d'une voix calme, posée et chaleureuse"
   ```
   Check the printed transcription (homophones like "cent / sans" are fine). `times.json` holds, per sentence, one time per word, already shifted by +0.5 s (voice start in the video). Punctuation alone ("?") takes no time. Video length = end of voice + 1 to 2 s.
4. **Scenes.** Plan one object per sentence (a feed of thumbnails, cards that light up, chips ticked or struck, a player with a timeline, a toggle, a counter, a progress bar, nodes linked by a light pulse, a big centred line...). Build each plan as a group `function gX(t)` like the template: visibility window, camera (`TC.curve` keys), `TC.fx` for focus blur and transition-only motion blur, objects animated with `TC.prog` + easings. Copy the times from `times.json` into `TC.phrase(...)`. Update `data-duration` and `DUR`.
5. **Look, sentence by sentence.** For each sentence, write in one line what the viewer SEES at that moment, from the rendered frames, never from the code. If the picture does not show what the voice says, rebuild the plan. Then: `bash SK/scripts/grid.sh <project> sheet.jpg <9 key times>` then read the sheet. Fix console errors first ("heure manquante" = a word without time). Check every plan: text big and sharp while read, nothing off screen, no empty frame, halo on the right object.
6. **Sound.** Write `son/cues.py` (one `tick/tap/snap` per visible action, `swoosh` per transition, pad chords per plan), set `son/timeline.json` to the video length, then:
   ```bash
   cd ~/tools/claude-motion && python3 -m sfx <project>/son/cues.py --timeline <project>/son/timeline.json --out <project>/son/sfx.wav
   bash SK/scripts/mix.sh <project>/voix/voix.wav <project>/son/sfx.wav <duration> <project>/assets/mix.wav
   ```
   Measure: `ffmpeg -ss <gap between two lines> -t 0.5 -i assets/mix.wav -af volumedetect -f null -` versus a line: 10 to 12 dB apart. Transcribe the final mix with Whisper (the voice must be fully understood).
7. **Render** in the background: `bash SK/scripts/render.sh <project> <out>.mp4` (fast capture path: about 12 min per 65 s). Longer than ~90 s: render in parts with `render.sh <p> partN.mp4 <start> <end>` (one background task max 2 h), then `concat.sh p1.mp4 p2.mp4 ... final.mp4`. Never detach with setsid/nohup (HyperFrames cancels). Then a 1 fps contact sheet of the MP4 and read it.
7b. **Motion check (mandatory)**: `python3 SK/scripts/motion_check.py <out>.mp4` (it also lists every 2 s slice that is too calm: add a plan or a camera move there). Refuse and fix if it says REFUS: Dieuvit rejected a video with 58 % frozen moments (« c'est un PowerPoint »). Every plan needs continuous motion (camera drift, scrolling, waves, travelling, bars), not only objects that pop in on words. Key frames look fine even when the video is frozen: never judge motion on screenshots.
8. **Deliver** on Telegram via Hermes (`hermes send --to "telegram:Dieuvit Haïdide" "MEDIA:<path>"`), MP4 is ~30 MB for 40 s. Publish nothing without Dieuvit's "go".

## Vertical 9:16 (validated test on 2026-12-17, `examples/test-9x16/`)

Same rules, same engine. Changes:
- Page: `data-width="1080" data-height="1920"`, `html, body, #main, .grp, .ph` at 1080x1920 / width 1080px, both canvases `width="1080" height="1920"`, and `TC.W = 1080; TC.H = 1920;` before the first `drawBG`.
- Text: 3 short lines allowed (2 to 4 words each), 90 to 116 px, top block from y 150 to about 500. Never wider than 960 px.
- Layout: stack objects from top to bottom (cards 700x300 one under the other, icon left, label right). Cross only the icon and strike the label with a red line, so the word stays readable.
- Camera: travelling mostly vertical (follow the card being said, then pull back). The screen-in-screen idea becomes a phone (rounded bezel, notch) that we dive into.
- Bursts and orbits: use a tall ellipse (x radius about 0.6 of y radius).
- Contact sheets: `TC_W=1080 TC_H=1920 TC_GW=360 TC_GH=640 bash SK/scripts/grid.sh ...`. `render.sh`, `mix.sh` and `motion_check.py` work unchanged.

## Engine API (`TC`)

| Call | Use |
|---|---|
| `TC.curve([[t,v],...])` | smooth camera or position curve (monotone, no overshoot) |
| `TC.prog(t,a,b,E.expo)` | 0..1 progress with easing (`E.lin o3 i2 io3 expo ioq back`) |
| `TC.phrase(parent, spec, times, {y, fs, left, lag})` | words on the voice; `left:0` + `y:-110` for a travelling sentence |
| `TC.wordFrame(t)` / `TC.phExit(ph,t,t0)` | animate all words / make a phrase leave (blur up, 0.26 s) |
| `TC.travel(world, ph, {t0, tz, dz, width, cy, cy1, layer})` | travelling on the word being said, pull-back at `tz`; `layer` = cards/chips drawn in final-view screen coordinates; call `cam.apply(t)` each frame and `cam.reset()` after fonts load |
| `TC.fx(el, id, dx, iso)` | horizontal motion blur `dx` (transitions only) + focus blur `iso` |
| `TC.vel(f,t)` | speed of a position curve per frame (feed it to `dx`) |
| `TC.orb(el, t, [{t0,t1,x0,y0,x1,y1,s0,s1}])` | light orb transition |
| `TC.sparks(x,y,t0,n,spread,down,seed)` | spark burst (closing cards: `down=true`, ticks: `false`) |
| `TC.drawBG(t, {gx,gy,gi, arc:{a,head}, waves:{a,y}, smoke:{a,off}, particles})` | the single lit set |
| `TC.ICO` | icons: check, x, play, zap, wave, bell, star, clock, user, heart, chart, msg |
| `TC.W`, `TC.H` | frame size used by `drawBG` and `travel` (default 1920x1080; set 1080x1920 for 9:16) |
| `TC.run(DUR, update, onFonts)` | HyperFrames timeline; `update(t)` must be a pure function of time |

## Version note

This is the V1 style, restored on 2026-12-17 at Dieuvit's request. A V2 rebuilt from the 124 s reference (several backgrounds: silk, lavender, royal blue; 3D devices; groove music) was rejected (« c'est nul, reviens à la V1 »). It is archived in `~/.claude/skills-quarantaine/style-trois-coups-16-9-v2-rejetee`: do not reuse it unless Dieuvit asks.

## Pitfalls already met

| Symptom | Fix |
|---|---|
| Words doubled on fast travellings | no `tmix`; motion blur only in the page and only on transitions |
| Playwright `evaluate` hangs | never return the GSAP timeline or `document.fonts` from `evaluate` (`snap.js` already safe) |
| Spoken instruction at the start of the voice | `voice.py` cuts before the first word of the script; check the transcription |
| Voice too "radio, energetic" | `tts.py` defaults to an energetic style: always pass `--style` |
| Pull-back text too small | put the long sentence on 2 lines (`|`) so the final view stays above 60 px |
| Background lags one frame behind objects | compute everything in one `update(t)`; do not mix GSAP tweens on the same properties |
| `first_frame_empty` | something must be visible at 0 s (the tilted object, the set) |
| Whisper mishears a word in the mix | transcribe the voice alone too: if it fails the same way, it is the TTS pronunciation; if only the mix fails, lower the sounds there (dense typing ticks masked « des mots ») |
| Render stalls | `--workers 3 --no-low-memory-mode`, `TMPDIR=/tmp`; kill by PID, never `pkill -f "hyperframes render"` |
