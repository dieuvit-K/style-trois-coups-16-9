---
name: style-trois-coups-16-9
description: Cinematic "Trois Coups" motion design in 16:9 (1920x1080, 60 fps, HyperFrames), v2 of 2026-12-17, rebuilt from a frame-by-frame + Gemini analysis of the 124 s reference "Le pouvoir du motion design" and validated first on the "Le Raconteur v3" video. Three background states (black or blue silk folds / night navy, light lavender, royal cobalt) that always change through a carrying element, 3D CSS phone and laptop, glass and white cards, B&W or cobalt-duotone real photos, words on the voice, typed text with caret, rolling odometer counters, glowing underline with a light head, struck pills, toggles, waveforms, speed curves, card flips, ghost trails, depth card clouds, camera travellings then pull-backs, forward transitions (object becomes background, orb, whip pan, dive), a 92 BPM groove music bed plus one dry UI sound per visible action, ending cut 1 to 2 s after the last line. Works for ANY subject. Use it whenever the user asks for a Trois Coups video in 16:9, "TC 16:9", "style TC cinéma", "comme la vidéo du Raconteur v3", "même style que la référence Trois Coups", a horizontal / YouTube / landscape motion design video in the Trois Coups look, or "recrée ce style sur tel sujet", even if he does not name the skill. For vertical 9:16 Trois Coups (lavender cards), use `style-trois-coups`; for any other motion design, `video-plan-continu` stays the default.
---

# Style Trois Coups 16:9 (cinéma), v2

Answer the user in their language, short sentences. Instructions below are in English on purpose (better understood by agents).

The look and motion are inspired by the Trois Coups agency; never put their name, logo, texts or footage in a video. Every video gets its own script, voice, photos and objects.

Reference analysis (read it before planning a video): `references/analyse-reference-gemini.md` (shot list, camera, 35 transitions, text modes, materials with HEX, sound design, rhythm, 15 key techniques of the 124 s reference). Facts checked by measurement on 2026-12-17: one continuous shot (no cut over 2 min except a deliberate "slideshow" parody), female voice (~258 Hz median), loudness -14 LUFS, loudness range 2.8 LU, music ~13 dB under the voice in the pauses, almost no silence (2.8 % of windows under -45 dB).

## The 12 rules (from the user's corrections and the reference; keep every one)

1. **Three background states, never a hard switch.** Silk (black `#020308`→`#0B0B13`, or blue-tinted for device scenes), night navy (`#070919` with cobalt glow), light lavender (`#F3F5FA`→`#E6EBF5`), royal cobalt (`#2B3E99`→`#1B2B8A`, used sparingly for hooks and key lines). Alternate every 1 to 3 beats, but ALWAYS through a carrying element: the object becomes the background (`TC.flood`), a light orb grows (`TC.orb`), a whip pan, a zoom through a slot or a pupil. A plain crossfade or cut between states looks like slides (the user's v1 rejection). Never pure `#000` or `#FFF`.
2. **Light and materials.** Dark glass cards (`.dcard`) on dark states, white cards (`.lcard`) with soft blue-tinted shadow on lavender, glossy spheres (`.orb3d`) and cobalt squircles (`.squircle`) floating and bobbing, rim-lit 3D devices (`TC.phone`, `TC.laptop`), sparks when something closes or gets ticked.
3. **3D camera, always alive.** Devices and cards arrive tilted (`perspective(1500-1800px) rotateY -18..-8°, rotateX 4-6°`) and blurred, then straighten into focus (rack focus). Pull-back reveals (`scale 1.35 → 1`), slow push (`+3 to 5 %` per beat). Nothing holds still more than 0.5 s, except a deliberate contrast moment.
4. **Words on the voice** (`TC.phrase`, themes `dark` / `light` / `royal`): each word arrives blurred, then sharp. Keywords `*mot*`, `_mot_` (glowing underline with a light head that grows left to right), `[mot]` capsule. 2 lines max, 110 to 140 px for headlines.
5. **Four text modes, mix them:** per-word blur-in; typed text with caret 35 to 50 ms per letter (`TC.typer`); rolling odometer for numbers (`TC.odometer`); travelling on a long sentence then pull-back (`TC.travel`).
6. **Directional motion blur only on transitions** (whip pan, flip, fast travel, odometer roll, orb): `TC.fx(el,id,dx)`. Text being read stays at 0 px blur. No `tmix` after render (it doubles words).
7. **One object per sentence that SHOWS it:** struck pills for "no X" (`TC.pill` + `TC.strike`), toggles for on/off (`TC.toggle`), a waveform for sound (`TC.wave`), a drawn speed curve (`TC.curveSVG`), a counter, a progress bar, a photo card whose label changes, a viewfinder that locks on a detail, a card cloud for "everything happens" (`TC.cloud`), a ghost-trailed ball (`TC.ghosts`), a card that flips to reveal (`TC.flip`).
8. **Real photos, one treatment:** B&W high contrast (`.photo.bw`) or cobalt duotone (`.photo.duo`), inside rounded cards. Real photos only (Wikimedia or the client's), or images generated in the Gemini app (free with the Pro plan) and then treated. Never a photo drawn by code.
9. **Sound like the reference:** a 92 BPM minimal electronic groove (`scripts/groove.py`: kick, snap on 2 and 4, hats, sub bass, pluck arpeggio, pad; quiet intro, beat drop on the first big reveal, optional "cut everything" moment) ~13 to 14 dB under the voice in the pauses; one short dry sound per visible action (tick, tap, pop, typing, odometer ratchet, toggle click); filtered whooshes only on transitions; a low sub hit on each background state change; short risers before big transitions; chimes rare and quiet (gain 0.03). Never a silence. Measure with `mix.sh` (it prints the gap).
10. **Voice:** soft female French voice by default (Achernar), calm, about 2.2 words per second, short sentences, 0.25 to 0.45 s pauses (`voice.py --pause 0.35`). One Gemini request for the whole script; the style instruction is read aloud and cut by `voice.py`.
11. **End 1 to 2 s after the last line.** Ending: profile photo in a rotating ring, "+" becomes a check, cursor clicks "S'abonner" (or the brand card for a client), short fade.
12. **Ask first** (the user's rule): subject, audience, voice, music yes/no, ending, length, photos source. Propose, do not decide.

## Files

| Path | What it is |
|---|---|
| `template/index.html` | 22 s demo of every v2 gesture (silk + 3D phone, card detach, typed text, flip to a B&W photo, struck pills, 3D laptop + odometer + duotone photo, glowing underline, dot floods to royal blue, whip pan, orb to lavender, photo swap + viewfinder, toggles). Copy it and replace content |
| `template/demo-v1.html.txt` | the v1 demo (single dark set), kept for reference |
| `template/assets/lib/tc16-engine.js` | the engine (API below), one file for every video |
| `template/assets/lib/tc16.css` | all shared styles (text, cards, pills, devices, photos, toggles, waves) |
| `template/assets/img/` | `profil.jpg` (Le Raconteur); add 3 real photos `photo1.jpg`, `photo2.jpg`, `photo3.jpg` for the demo (not shipped: licences) |
| `template/son/cues.py` | sound sheet of the demo (one sound per action) |
| `references/analyse-reference-gemini.md` | full analysis of the 124 s reference |
| `examples/raconteur-v3/` | first validated video (single-set version, 40 s) |
| `scripts/voice.py` | Gemini TTS + cut of the spoken instruction + pauses + word times per sentence |
| `scripts/groove.py` | the music bed (92 BPM groove, drop, cut, end chord) |
| `scripts/mix.sh` | voice + sfx + music → `assets/mix.wav` at -14 LUFS, sidechain, prints the voice/background gap |
| `scripts/snap.js`, `scripts/grid.sh` | key frames and contact sheets (report page errors and missing word times) |
| `scripts/render.sh` | HyperFrames 60 fps, 3 workers, encode, black-frame check |

`SK` = `~/.claude/skills/style-trois-coups-16-9`.

## Workflow

0. Ask the direction questions (rule 12). Re-read `references/analyse-reference-gemini.md` sections 1, 3 and 9.
1. **Script**: short sentences (4 to 8 words), one idea and one object each, 40 to 60 s. Numbers in words. A hook that talks about the viewer, a contrast moment in the middle if it fits.
2. **Beat plan**: for each sentence, write: background state, object (rule 7), camera move, transition out (with its carrying element), sounds. Alternate states every 1 to 3 beats.
3. **Project**: `cp -r SK/template ~/Videos/<name>`; photos in `assets/img/` (Wikimedia, client, or Gemini app images).
4. **Voice**: `~/.venvs/whisper/bin/python SK/scripts/voice.py --script voix/script.txt --out voix --voice Achernar --pause 0.35`. Check the transcription; `voix/times.json` holds word times already shifted by +0.5 s.
5. **Scenes**: one group `function gX(t)` per beat (visibility window, camera curve, `TC.fx` for focus and transition blur, objects with `TC.prog`). Background: `TC.drawBG(t, {mix:{silk,navy,lav,royal}, silkTint, streaks, gx, gy})` with weights switched under the carrying element.
6. **Look**: `bash SK/scripts/grid.sh <project> sheet.jpg <9 times>`, read the sheet, fix console errors first, check every beat.
7. **Sound**: `son/cues.py` (copy the demo one), then
   ```bash
   cd ~/tools/claude-motion && python3 -m sfx <p>/son/cues.py --timeline <p>/son/timeline.json --out <p>/son/sfx.wav
   PYTHONPATH=~/tools/claude-motion python3 SK/scripts/groove.py --dur <D> --out <p>/son/musique.wav --drop <first big reveal> [--cut a b] --end-chord
   bash SK/scripts/mix.sh <p>/voix/voix.wav <p>/son/sfx.wav <D> <p>/assets/mix.wav 0.5 <p>/son/musique.wav -10
   ```
   Adjust the last number (music gain) until the printed gap is 12 to 15 dB. Transcribe the final mix with Whisper.
8. **Render** in the background (about 30 s of render per second of video): `bash SK/scripts/render.sh <p> <out>.mp4`, then a 1 fps contact sheet of the MP4.
9. **Deliver** the MP4 to the user. Publish nothing without the user's explicit "go".

## Engine API (`TC`)

| Call | Use |
|---|---|
| `TC.curve([[t,v],...])`, `TC.prog(t,a,b,E.x)` | camera curves; progress with easing (`lin o3 i2 io3 expo ioq back`) |
| `TC.phrase(parent, spec, times, {y, fs, left, lag, theme})`, `TC.wordFrame(t)` | words on the voice (themes dark / light / royal) |
| `TC.phExit(ph,t,t0)`, `TC.phShrink(ph,t,t0)` | text exits (up + blur, or shrink + blur) |
| `TC.typer(el, text, t0, ms)` → `f(t)` | typed text with caret |
| `TC.odometer(el, digits, fontSize)` → `f(value)` | rolling counter with vertical blur |
| `TC.travel(world, ph, {...})` | travelling on the spoken word, pull-back (`cam.apply(t)`) |
| `TC.fx(el,id,dx,iso)`, `TC.vel(f,t)` | transition blur (horizontal) + depth blur |
| `TC.flip(card, front, back, t, t0, dur)` | 2D flip (scaleX), returns `{p, blur}` |
| `TC.ghosts(parent, cls, n)` → `f(posFn, t, on)` | 3 ghost trails (2, 4, 6 frames late) |
| `TC.cloud(items)` → `f(t, push, focusZ)` | card cloud in depth, blur by distance |
| `TC.phone(parent, w)`, `TC.laptop(parent, w)` → `{el, screen}` | rim-lit 3D devices; tilt `el` with `perspective()` |
| `TC.pill(parent, txt, light)`, `TC.strike(pill,t,t0)` | pills and negation strike |
| `TC.toggle(parent, on)` (`._set(0..1)`), `TC.wave(parent, n)` (`._frame(t, amp)`), `TC.curveSVG(parent,w,h,d)` (`._draw(0..1)`) | UI demos |
| `TC.flood(el, t, t0, dur, [x,y,w,h,r], color)` | the object becomes the background |
| `TC.orb(el, t, segments)`, `TC.sparks(...)` | light orb transition, spark bursts |
| `TC.drawBG(t, {mix:{silk,navy,lav,royal}, silkTint, streaks, gx, gy})` | the backgrounds (v1 call without `mix` still works) |
| `TC.run(DUR, update, onFonts)` | HyperFrames timeline; `update(t)` must be a pure function of time |

## Pitfalls already met

| Symptom | Fix |
|---|---|
| Lavender looks grey or dirty | radial gradients must fade to the same colour at alpha 0, not to transparent black (fixed in `glow`) |
| Silk looks like thin wires | silk = filled shaded bands + thin rim light + soft glow (engine `silk()`), not strokes only |
| Words doubled on fast travellings | no `tmix`; blur only on transitions |
| 3D flattened | a CSS `filter` on a parent kills `preserve-3d`: flip cards in 2D (`TC.flip`), tilt devices with `perspective()` on the element itself |
| Playwright `evaluate` hangs | never return the GSAP timeline or `document.fonts` (`snap.js` is safe) |
| Spoken instruction at the start of the voice | `voice.py` cuts it; check the transcription |
| Gemini API answers 402 | the API key has no prepaid credit left: do not pay; TTS may still work; for video analysis use the Gemini web app with your own account |
| Background lags one frame | compute everything in `update(t)`; do not mix GSAP tweens on the same properties |
| Render stalls | `--workers 3 --no-low-memory-mode`, `TMPDIR=/tmp`; kill by PID only |
