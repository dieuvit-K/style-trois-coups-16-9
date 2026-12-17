---
name: style-trois-coups-16-9
description: Cinematic "Trois Coups" motion design in 16:9 (1920x1080, 60 fps, HyperFrames), validated on 2026-12-17 with the "Le Raconteur v3" video. One single dark night-blue set lit by a moving halo, glass UI objects that arrive in 3D perspective and come into focus, words that arrive one by one on the voice, long sentences filmed in a camera travelling then a pull-back that reveals everything, forward transitions (light orb, whip pan, dive into an object), a soft music bed plus one short dry UI sound per visible action, and an ending with the profile photo cut 1 to 2 s after the last line. Works for ANY subject: write the script, generate the Gemini voice, build scenes with the tc16 engine, render. Use it whenever the user asks for a Trois Coups video in 16:9, "TC 16:9", "style TC cinéma", "comme la vidéo du Raconteur v3", "même style que la v3", a horizontal / YouTube / landscape motion design video in the Trois Coups look, or "recrée ce style sur tel sujet", even if he does not name the skill. For vertical 9:16 Trois Coups (lavender cards), use `style-trois-coups`; for any other motion design, `video-plan-continu` stays the default.
---

# Style Trois Coups 16:9 (cinéma)

Answer the user in their language, short sentences. Instructions below are in English on purpose (better understood by agents).

The look and motion are inspired by the Trois Coups agency; never put their name, logo, texts or footage in a video. Every video gets its own script, voice and objects.

## The 10 rules (all came from the user's corrections, keep every one)

1. **One set only.** Dark night blue (`#070914` to `#0b0f22`) for the whole video, lit by a halo that follows the important object. No lavender, royal blue or white backgrounds in between (that looks like slides).
2. **Light, not flat UI.** Glass objects (`.glass`), glowing edges, sparks when something closes or gets ticked, dotted violet wave band, comet arc, thin smoke lines.
3. **3D camera.** Objects arrive tilted in perspective (`perspective(1500px) rotateY/rotateX`) and blurred, then straighten and come into focus (rack focus). The camera always drifts or pushes forward; nothing is ever frozen.
4. **Words on the voice.** Each word arrives blurred and lavender, then sharp and white (`TC.phrase` + `TC.wordFrame`). Keywords: `*mot*` (bright lavender), `_mot_` (underlined), `[mot]` (glowing capsule). 2 lines max per phrase, big text (92 to 150 px).
5. **Travelling sentences.** At least one long sentence per video is filmed as a camera travelling that follows the word being said, then the camera pulls back to show the whole sentence with its objects (`TC.travel`). Objects under the text are out of focus during the travelling and sharp after the pull-back.
6. **Directional motion blur ONLY on transitions** (orb, whip pan, dive, side entrance before the first word). Never blur or stretch a text while it is being read. Do not add `tmix` after rendering: it doubles the words during fast travellings.
7. **Forward transitions.** Each plan is born from the previous one: cards shrink into dots that merge into a light orb, a whip pan ends in an orb, the camera dives into an object (a node, a check badge) to enter the next plan.
8. **Sound: one short dry sound per visible action** (scroll tick, counter, bar rising, check, toggle, chip, icon, cursor click). Whooshes only on transitions. Chimes rare and low (gain 0.03 max). A soft continuous music bed with a light pulse, 10 to 12 dB under the voice (measure it). Light reverb, the bed ducks under the voice.
9. **End 1 to 2 s after the last line.** Ending: profile photo in a rotating ring, "+" that becomes a check, a cursor that clicks "S'abonner", then a short fade. No 3 to 4 s of floating music.
10. **Voice: one Gemini request for the whole script** (free quota ~10 a day), soft or matching voice chosen with the user, short French style instruction (it is read aloud: `voice.py` cuts it).

## Files

| Path | What it is |
|---|---|
| `template/` | Starter project: `index.html` (15 s demo of the 5 key gestures), `assets/lib/tc16-engine.js`, GSAP, Inter font, `son/cues.py` (sound sheet), `hyperframes.json` |
| `template/assets/lib/tc16-engine.js` | The engine (API below). Do not fork it per video; add helpers in the project page |
| `examples/raconteur-v3/` | The validated 40 s video: `index.html` (all scenes, written before the engine existed, read it for scene ideas and timings), `cues.py` (351 sounds), `script.txt` |
| `scripts/voice.py` | Gemini TTS + cut of the spoken instruction + pauses between sentences + word times per sentence (`times.json`) |
| `scripts/mix.sh` | Voice + sound sheet -> `assets/mix.wav` at -14 LUFS, bed ducking, reverb |
| `scripts/snap.js`, `scripts/grid.sh` | Key frame screenshots and a 3-column contact sheet (reports page errors and missing word times) |
| `scripts/render.sh` | HyperFrames render at 60 fps, 3 workers, then encode (no tmix) and black frame check |

`SK` = `~/.claude/skills/style-trois-coups-16-9`.

## Workflow

0. **Ask first** (rule of the user): subject, audience, voice (gender, tone), music bed yes/no, ending (profile photo or brand), length. Propose, do not decide.
1. **Script.** Short sentences (one idea, one object each), 40 to 60 s. Numbers written in words. Show it to the user if he has not given it.
2. **Project.** `cp -r SK/template ~/Videos/<name>` then put the profile photo in `assets/img/profil.jpg`.
3. **Voice.**
   ```bash
   ~/.venvs/whisper/bin/python SK/scripts/voice.py --script voix/script.txt --out voix --voice Achernar --style "Lis doucement, d'une voix calme, posée et chaleureuse"
   ```
   Check the printed transcription (homophones like "cent / sans" are fine). `times.json` holds, per sentence, one time per word, already shifted by +0.5 s (voice start in the video). Punctuation alone ("?") takes no time. Video length = end of voice + 1 to 2 s.
4. **Scenes.** Plan one object per sentence (a feed of thumbnails, cards that light up, chips ticked or struck, a player with a timeline, a toggle, a counter, a progress bar, nodes linked by a light pulse, a big centred line...). Build each plan as a group `function gX(t)` like the template: visibility window, camera (`TC.curve` keys), `TC.fx` for focus blur and transition-only motion blur, objects animated with `TC.prog` + easings. Copy the times from `times.json` into `TC.phrase(...)`. Update `data-duration` and `DUR`.
5. **Look.** `bash SK/scripts/grid.sh <project> sheet.jpg <9 key times>` then read the sheet. Fix console errors first ("heure manquante" = a word without time). Check every plan: text big and sharp while read, nothing off screen, no empty frame, halo on the right object.
6. **Sound.** Write `son/cues.py` (one `tick/tap/snap` per visible action, `swoosh` per transition, pad chords per plan), set `son/timeline.json` to the video length, then:
   ```bash
   cd ~/tools/claude-motion && python3 -m sfx <project>/son/cues.py --timeline <project>/son/timeline.json --out <project>/son/sfx.wav
   bash SK/scripts/mix.sh <project>/voix/voix.wav <project>/son/sfx.wav <duration> <project>/assets/mix.wav
   ```
   Measure: `ffmpeg -ss <gap between two lines> -t 0.5 -i assets/mix.wav -af volumedetect -f null -` versus a line: 10 to 12 dB apart. Transcribe the final mix with Whisper (the voice must be fully understood).
7. **Render** in the background (about 25 min for 40 s): `bash SK/scripts/render.sh <project> <out>.mp4`. Then a 1 fps contact sheet of the MP4 and read it.
8. **Deliver** the MP4 to the user (about 30 MB for 40 s). Publish nothing without the user's explicit "go".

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
| `TC.run(DUR, update, onFonts)` | HyperFrames timeline; `update(t)` must be a pure function of time |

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
| Render stalls | `--workers 3 --no-low-memory-mode`, `TMPDIR=/tmp`; kill by PID, never `pkill -f "hyperframes render"` |
