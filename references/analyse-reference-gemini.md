# Reverse-Engineering Motion Design — « Trois Coups » (124 s)

**Spécifications techniques :** `1024×576` (16:9), `30 fps`, `124,23 s` au total (`00:00.0–02:00.0` film principal ; `02:00.0–02:04.2` outro TikTok), audio stéréo AAC `44,1 kHz`.

## 1. SHOT LIST

| # | Timecode | Background | Main Object(s) | Voiceover (French, verbatim) | Text on Screen |
|---|---|---|---|---|---|
| 1 | `00:00.0–00:02.0` | Black translucent silk/ribbon arcs (`#020308` → `#0B0B13`) with soft white rim glow | 3D matte-black iPhone angled 3/4 left, scrolling dark UI cards; top card shows glowing 3D orb + audio equalizer bars + pill button | « Vous venez de vous arrêter » | Phone status bar (`9:41`) |
| 2 | `00:02.0–00:04.3` | Same black translucent silk arcs; blurred phone drifts left into background | Top dark frosted-glass UI card detaches and flies center-front; glowing sphere bounces across card leaving 4 ghost trails, then clears for headline | « sur une vidéo où rien n'a été filmé. » | **Rien n’a été filmé.** (white underline grows under `filmé.`) |
| 3 | `00:04.3–00:07.3` | Same black silk arcs | Central card rotates 3D Y-axis (heavy motion blur) to reveal monochrome studio photo of minimalist black chair with hard diagonal shadow; 3 dark pill chips at bottom (`• Caméra`, `• Décor`, `• Acteur`) get struck through sequentially | « Pas de caméra, pas de décor, pas d'acteur. » | `Caméra` (struck) · `Décor` (struck) · `Acteur` (struck) |
| 4 | `00:07.3–00:10.8` | Same black silk arcs | Card rotates back to dark matte UI window; glowing 3D sphere, rounded square, pill, audio play pill, and toggle switch assemble inside | « Juste du texte, des formes, une interface, » | **Texte** (typed with vertical caret) |
| 5 | `00:10.8–00:12.1` | Same black silk arcs | Dark UI card pushes up; ChatGPT-style prompt bar slides in below (`+`, waveform, circular up-arrow) | « et du mouvement. » | **Et du** (typed with caret) |
| 6 | `00:12.1–00:16.4` | Dark navy silk arcs (`#010512` → `#070A20`) with cobalt ambient tint | 3D dark laptop centered at slight 3/4 tilt showing cobalt-blue version of the UI card (`#2B3AAB`); silhouetted hand taps screen; 3 floating satellite glass cards pop around it (top-left pill, right hand-holding-orb photo card, bottom-left rolling counter) | « Des mots qui arrivent, des cartes qui s'ouvrent, des compteurs qui tournent. » | Laptop: `Texte` · Pills: **mots**, **60 i/s** (rolls up from `0` to `60`) |
| 7 | `00:16.4–00:18.6` | Dark navy silk arcs (`#010512` → `#070A20`) | Laptop drops below frame; centered headline with electric-blue glowing underline + trailing dot | « Ça s'appelle le motion design. » | **motion design.** |
| 8 | `00:18.6–00:21.8` | Vibrant royal/cobalt blue radial gradient (`#253EAC` → `#1B2B8A`) | Horizontal thin white rail with glowing orb sliding along it; faint horizontal speed streaks | « Et vous êtes toujours là. Ce n'est pas un hasard. » | **Et vous êtes toujours là.** → whip-pan right → **Ce n’est pas un hasard.** |
| 9 | `00:21.8–00:25.5` | Soft light lavender / ice-white radial cloud gradient (`#E6EBF5` → `#EDEEF3`) | Vertical rounded photo card on left; card 1 (blurred B&W standing figure) scrolls up quickly, replaced by card 2 (hand pinching chrome-liquid metallic disc); blue corner viewfinder brackets lock onto disc; white pill label on right | « Une image fixe, on la survole. Un mouvement, on le suit. » | Pill swaps: **Image fixe** → **Mouvement** |
| 10 | `00:25.5–00:27.5` | Deep black with cobalt-blue macro wash (`#010412` + `#1E40FF`) | Macro close-up of human eye tinted monochrome cobalt blue; rotating thin white HUD reticle around iris with tiny telemetry text | « L'œil ne peut pas s'en empêcher. » | `NX-08` (inside HUD ring) |
| 11 | `00:27.5–00:32.4` | Deep navy (`#070919`) with radial blue glow and curved light streaks | Central glowing blue orb explodes/expands into a 3D orbital constellation of 8–10 floating photo cards (hands, chair, eye, orb, cube); live pill timer ticks `• 0:29` → `• 0:30`; constellation zooms/blurs away leaving orb + white pill | « Alors ici, il se passe quelque chose à chaque seconde. Et vous attendez la suite. » | **Il se passe quelque chose** · `• 0:29` → `• 0:30` · **La suite** |
| 12 | `00:32.4–00:37.7` | Soft light lavender (`#EAEDF4`) with subtle pale-blue bokeh clouds | Large dark-navy bold kinetic typography (`#0B132B`) scrolling/tracking horizontally; royal-blue underline sweeps under key phrases | « Mais bouger ne suffit pas. Quatre réglages séparent l'amateur du pro. » | **Mais bouger ne suffit pas.** → **Quatre réglages séparent l’amateur du pro.** |
| 13 | `00:37.7–00:39.5` | Light lavender (`#EAEDF4`) | Dark matte horizontal dock/panel (`#0A0D18`) with 4 glowing white rounded-square slots; slot 1 highlighted with electric-blue border | « Un : la vitesse. » | **Vitesse** |
| 14 | `00:39.5–00:44.5` | Light lavender (`#EAEDF4`) | Two horizontal timeline tracks with tick marks: top = linear grey ball (uniform ticks), bottom = eased blue ball (dense ticks at ends, sparse in middle); blue cubic-bezier S-curve draws across; floating 3D sphere, blue rounded square, mini UI card bob softly above | « Lent, rapide, lent. Rien ne démarre d'un coup, rien ne s'arrête net. » | Pills below track: **Lent** · **Rapide** · **Lent** |
| 15 | `00:44.5–00:50.2` | Deep navy (`#060816`) with faint centered vertical waveform bars | Dark glass pill (`2 · Flou`) morphs into centered bold white word `Vite` that zips left/right with directional blur vs stepped stutter; 4 corner floating elements (3D iridescent sphere, blue square, mini curve card, mini audio card) | « Deux : le flou. Ce qui va vite laisse une traînée. Sans elle, l'image saccade. » | **2 · Flou** → **Vite** |
| 16 | `00:50.2–00:56.1` | Light lavender (`#EAEDF4`) with thin blue wave curve across background | White pill `3 · Raccords` + square/circle icons → splits into 2 side-by-side B&W photo cards (hands); blue circle detaches from left card, travels across gap, stretches into a cobalt capsule over right card, and scales up to fill frame | « Trois : les raccords. On ne coupe pas. Un élément survit et devient le plan suivant. » | **3 · Raccords** |
| 17 | `00:56.1–01:01.4` | Royal blue (`#2635A6` → `#1B2B8A`) | Dark glass audio-editor card with white pulsing vertical waveform, horizontal scrub rail, diamond keyframe markers, and vertical white playhead; white pills above card pop in | « Quatre : le son. Il tombe pile sur l'image. Ni avant, ni après. » | **Son** · **Avant** · **Après** |
| 18 | `01:01.4–01:03.7` | Light lavender (`#EAEDF4`) with thin blue spline + floating blue square | White card listing 4 numbered rows with royal-blue iOS toggle switches (`1 Vitesse`, `2 Flou`, `3 Raccords`, `4 Son`); all 4 toggles flip OFF top-to-bottom | « Maintenant, on coupe tout. » | `1` **Vitesse** / `2` **Flou** / `3` **Raccords** / `4` **Son** |
| 19 | `01:03.7–01:12.7` | **Flat dead grey (`#E4E5EA`)**, zero gradients, zero depth | Deliberately amateur "PowerPoint" sequence: hard cuts, linear motion, no motion blur, no shadows. (1) `motion design.` + 3 flat color squares; (2) `Texte` + grey circle + static toggle; (3) white flat card `Attention` with linear downward line chart dropping to bottom-right; (4) grey wireframe video placeholder slides off | « Même texte, mêmes couleurs, et pourtant on dirait un diaporama. Vous l'avez senti tout de suite. Vos clients aussi le sentent. Et ils passent à la vidéo suivante. » | **motion design.** · **Texte** · **Attention** |
| 20 | `01:12.7–01:14.2` | Flat grey (`#E4E5EA`) → snaps back into deep navy (`#070919`) | Same 4-toggle card; toggles flip back ON with bright white bloom glow | « On rallume. » | `1` **Vitesse** / `2` **Flou** / `3` **Raccords** / `4` **Son** |
| 21 | `01:14.2–01:17.2` | Deep navy (`#070919`) with radial cobalt glow (`#2A4499`) and thin white orbital arcs | Thin white concentric circular arcs spin in 3D → headline appears → zooms into glowing central blue orb surrounded by rushing photo cards | « Comment ça se fabrique ? On part de votre idée. » | **Comment ça se fabrique ?** |
| 22 | `01:17.2–01:19.7` | Deep navy (`#070919`) with soft blue bloom | Tilted dark frosted-glass card titled `Script`; 3 bullet lines reveal progressively with a glowing blue dot/beam sweeping each line | « On écrit le script, une idée par phrase. » | **Script** · `• Vous venez de vous arrêter.` / `• Rien n'a été filmé.` / `• Et du mouvement.` |
| 23 | `01:19.7–01:21.6` | Deep navy (`#070919`) | Dark frosted-glass card titled `Voix off` with glowing blue REC indicator dot; centered white waveform bars pulse live | « On enregistre la voix off. » | **Voix off** |
| 24 | `01:21.6–01:26.3` | Deep navy (`#070919`) | Giant vector-outline `mot` with blue Bezier anchor handles and white arrow cursor adjusting `o`, snaps to solid white **mot**; below, mini After Effects-style timeline with 2 tracks and diamond keyframes clicked into place by cursor | « On anime chaque mot, calé sur la voix. On pose chaque son à l'image près. » | **mot** |
| 25 | `01:26.3–01:31.3` | Soft light grey-lavender studio backdrop (`#DCE0E8` → `#ECEFF4`) | Two silhouetted hands hold up a 3D MacBook displaying the cobalt-blue UI animation (`4K` pill pops on right) → morphs/wipes into a real hand holding an iPhone vertically playing the same blue UI (`Prête à poster` white pill pops on left) | « Et vous recevez votre vidéo en 4K, au format de vos réseaux, prête à poster. » | **4K** · **Prête à poster** |
| 26 | `01:31.3–01:34.9` | Royal blue (`#2635A6`) | Four white camera viewfinder corner brackets framing dark pill `• REC`; blue-tinted chair photo slides through brackets, then `REC` gets struck through cleanly | « Vous n'avez rien eu à filmer. Personne n'est passé devant la caméra. » | `• REC` (then struck through) |
| 27 | `01:34.9–01:36.6` | Light lavender (`#EAEDF4`) | Dark navy rounded-square app icon (`#0E1538`) with bold white `?` pops in center-left with soft drop shadow | « Et ça sert à quoi ? » | **?** |
| 28 | `01:36.6–01:44.5` | Light lavender (`#EAEDF4`) | Left column cycles 5 visual cards: (1) B&W hands holding glowing glass cube; (2) dark UI option list card; (3) hand holding iPhone with dark-blue app UI; (4) cobalt 3D sphere with 3 connected white nodes; (5) moody dark-teal cocktail photo. Right column stacks 5 words vertically with a vertical blue active-indicator bar moving down | « Un lancement à annoncer. Une offre à expliquer. Une appli à montrer. Un service à faire comprendre. Un commerce à faire connaître. » | **Lancement** / **Offre** / **Appli** / **Service** / **Commerce** |
| 29 | `01:44.5–01:47.3` | Deep navy (`#070919`) with bottom-center cobalt radial bloom | Bold white two-line statement sliding horizontally into center; white-to-blue glowing underline + dot sweeps under line 2 | « Si ça s'explique, ça s'anime. » | **Si ça s’explique, ça s’anime.** |
| 30 | `01:47.3–01:51.5` | Light lavender (`#EAEDF4`) | Horizontal royal-blue progress bar with glowing orb head rolling from `88%` to `100%`; 3 grey sub-progress bars fill beneath; floating play icon, tilted blue rounded square, and mini graph card drift gently | « Vous avez regardé jusqu'au bout. Vos clients regarderont aussi. » | **88%** → **100%** |
| 31 | `01:51.5–01:55.2` | Light lavender (`#EAEDF4`) | White pill DM input bar with `TROISCOUPS` circular avatar on left and navy circular send arrow on right; `Instagram` pill sits above; right side shows B&W hand holding white card with `3C` logo | « Écrivez-nous en message privé, @troiscoups.fr. » | `Instagram` · `Message privé` → typed **@troiscoups.fr** |
| 32 | `01:55.2–02:00.0` | Royal blue radial gradient (`#2B3E99` center → `#1A2A77` edges) | White `3C` monogram + `TROISCOUPS` wordmark centered; tagline below; footer line + white pill `@troiscoups.fr` | « Trois Coups. Faites-les rester. » | **3C TROISCOUPS** · **Faites-les rester.** · `Vidéos en motion design` **`@troiscoups.fr`** |
| 33 | `02:00.0–02:04.2` | TikTok default dark navy (`#12131C`) | Standard TikTok platform outro animation | *(TikTok jingle)* | TikTok logo · `@troiscoups.fr` |

## 2. CAMERA

Every shot except the deliberate "diaporama" parody (`01:03.7–01:12.7`) has **continuous living camera motion** — never a locked static frame.

| Beats | Camera Move & 3D Angles | Speed Curve | Duration |
|---|---|---|---|
| **1–2** (`00:00–00:04.3`) | Slow dolly-in + orbit right on 3D phone (`rotateY: -18° → -8°`, `rotateX: 4°`); on card detach, rack-focus push-in onto card (`scale: 0.92 → 1.04`) | `power3.out` on settle, continuous `0.4%/s` linear drift | 2.0 s + 2.3 s |
| **3–5** (`00:04.3–00:12.1`) | Subtle Z-push (`1.0 → 1.05`) with gentle 3D card tilt (`rotateY: ±6°`, `rotateX: 2°`); tilt-down pan (`translateY`) at `00:10.8` to follow prompt bar | `expo.out` on snaps, `sine.inOut` ambient float | 3.0 s / 3.5 s / 1.3 s |
| **6–7** (`00:12.1–00:18.6`) | Pull-back reveal (`scale: 1.35 → 1.0`) to uncover 3D laptop (`rotateY: -12°`, `rotateX: 6°`); slow upward pedestal pan as laptop exits bottom | `power4.out` pull-back, smooth `power2.inOut` pan | 4.3 s + 2.2 s |
| **8** (`00:18.6–00:21.8`) | Fast horizontal whip-pan left-to-right (`translateX`) tracking along the white rail | `expo.inOut` whip (`0.35 s`) + slow `15 px/s` drift | 3.2 s |
| **9–10** (`00:21.8–00:27.5`) | Vertical scroll-pan on card stack (`translateY`), then aggressive Z-zoom punch straight into the metallic disc → match-cut into macro eye (`scale: 1.0 → 1.08` slow creep) | `power3.in` zoom punch, `none` (constant creep) on eye | 3.7 s + 2.0 s |
| **11** (`00:27.5–00:32.4`) | Dramatic Z-pull-out from eye pupil (`scale: 2.2 → 1.0`) revealing 3D card cloud with multi-plane parallax (`Z: -300px` to `+120px`), then lateral pan-right to isolate `La suite` | `expo.out` burst + `power2.inOut` pan | 4.9 s |
| **12–13** (`00:32.4–00:39.5`) | Continuous horizontal camera pan left-to-right following typography lines, punctuated by a fast whip-pan into the 4-slot black dock (`rotateZ: -1.5°` subtle Dutch tilt) | `expo.inOut` whips, `power2.out` settle | 5.3 s + 1.8 s |
| **14–16** (`00:39.5–00:56.1`) | Mostly frontal 2.5D camera with subtle breathing Z-drift (`1.0 → 1.03`) and slight parallax on floating corner props; Beat 16 ends with a Z-push into the expanding blue pill | `sine.inOut` breathing, `expo.in` push-through | 5.0 s / 5.7 s / 5.9 s |
| **17–18** (`00:56.1–01:03.7`) | Subtle 3D perspective tilt (`rotateX: 3°`, `rotateY: -4°`) on audio card, then clean top-down frontal push-in on toggle list | `power3.out` entry, gentle `0.5%/s` creep | 5.3 s + 2.3 s |
| **19** (`01:03.7–01:12.7`) | **ZERO camera motion.** Completely locked 2D orthographic frame (intentional contrast to prove the point) | Linear / none | 9.0 s |
| **20–24** (`01:12.7–01:26.3`) | Explosive Z-zoom through glowing toggles into deep navy 3D space; continuous Z-dolly-in through orbital rings (`01:14`), rushing cards (`01:16`), tilted `Script` card (`rotateY: -8°`, `rotateX: 4°`), `Voix off` card, and close-up push-in on `mot` + timeline | `expo.out` punches with `back.out(1.2)` micro-overshoot on cards | 13.6 s across 5 beats |
| **25–26** (`01:26.3–01:34.9`) | Slow Z-pull on MacBook (`scale: 1.08 → 1.0`), lateral pan/morph to vertical iPhone (`scale: 0.96 → 1.02`), then frontal lock-on with tiny breathing scale on `REC` viewfinder | `power3.out` settle + `0.5%/s` drift | 5.0 s + 3.6 s |
| **27–28** (`01:34.9–01:44.5`) | Micro Z-push on `?` icon; Beat 28 stays anchored on right-hand vertical list while left-hand card slot swaps with vertical inertia | `power4.out` per card swap (`0.35 s`) | 1.7 s + 7.9 s |
| **29–32** (`01:44.5–02:00.0`) | Fast horizontal whip-in on `Si ça s'explique`, Z-push out to lavender `100%` bar, smooth vertical slide to DM bar, then clean frontal Z-pull-out (`1.06 → 1.0`) on royal-blue brand outro | `expo.out` entries, `power2.out` final settle | 15.5 s across 4 beats |

## 3. TRANSITIONS

At `30 fps`, most transitions last **8 to 14 frames (`0.27–0.47 s`)**. Hard cuts are almost never used except during the intentional "diaporama" parody (`01:03.7–01:12.7`).

| Timecode | From → To | Technique | Duration (30 fps) | Continuity Element |
|---|---|---|---|---|
| `00:02.0` | Phone → Glass card | **Z-lift detach + rack focus** | 12 fr (`0.40 s`) | Top UI card on phone screen pops out into foreground |
| `00:04.3` | Text card → Chair photo | **3D Y-axis card flip (180°)** with directional blur | 10 fr (`0.33 s`) | The rounded-rectangle card frame itself |
| `00:07.3` | Chair → UI card | **3D Y-axis card flip back** | 10 fr (`0.33 s`) | Same card geometry flips back to dark UI |
| `00:10.8` | UI card → Prompt bar | **Vertical slide/push up** | 9 fr (`0.30 s`) | Bottom edge of UI card pushes up as prompt bar enters |
| `00:12.0` | Prompt bar → Laptop | **Zoom-out morph + color shift** (black → cobalt) | 12 fr (`0.40 s`) | The UI card turns cobalt blue and docks inside the laptop screen |
| `00:16.3` | Laptop → `motion design.` | **Vertical drop + blur-in text** | 10 fr (`0.33 s`) | Top bezel of laptop exits bottom as headline emerges above it |
| `00:18.6` | Dark navy → Royal blue | **Expanding light/color wipe** from glowing dot | 8 fr (`0.27 s`) | The blue dot at the end of `motion design.` floods the background |
| `00:20.1` | `toujours là.` → `pas un hasard.` | **Horizontal whip pan** with heavy X motion blur | 8 fr (`0.27 s`) | Continuous horizontal white line + moving orb |
| `00:21.7` | Royal blue → Lavender | **Fast upward wipe / light flash** | 7 fr (`0.23 s`) | Motion momentum from horizontal rail |
| `00:25.4` | Chrome disc → Blue eye | **Zoom-through match cut** | 9 fr (`0.30 s`) | Circular chrome disc in hand matches circular iris/pupil |
| `00:27.5` | Eye → 3D Card cloud | **Zoom-out explosion** from pupil | 12 fr (`0.40 s`) | White center dot in pupil becomes central glowing orb |
| `00:32.3` | Dark navy → Lavender | **Scale-up pill wipe / flash** | 8 fr (`0.27 s`) | White `La suite` pill expands to become the light-lavender background |
| `00:34.7` | `ne suffit pas.` → `Quatre réglages` | **Horizontal whip pan** | 9 fr (`0.30 s`) | Horizontal baseline continuity |
| `00:37.6` | Text → 4-slot dock | **Horizontal whip pan** | 8 fr (`0.27 s`) | Text blurs out left as black dock whips in from right |
| `00:39.4` | 4-slot dock → Speed curves | **Zoom-through slot 1** | 10 fr (`0.33 s`) | White glowing square #1 expands into the lavender canvas |
| `00:44.4` | Lavender → Dark navy (`2 · Flou`) | **Dark iris/color wash + radial blur** | 9 fr (`0.30 s`) | Floating 3D sphere & blue square survive across the color inversion |
| `00:50.1` | Dark navy → Lavender (`3 · Raccords`) | **Bright flash + pill morph** | 9 fr (`0.30 s`) | Central word `Vite` collapses into white pill `3 · Raccords` |
| `00:55.9` | Lavender → Royal blue (`4 · Son`) | **Object becomes background** | 11 fr (`0.37 s`) | Cobalt blue capsule scales up until it fills 100% of frame as royal-blue BG |
| `01:01.3` | Royal blue → Toggle list | **Zoom-out / white card wipe** | 9 fr (`0.30 s`) | Background flips back to lavender with blue spline |
| `01:03.6` | Toggle list → Diaporama | **Hard cut (1 frame)** | 1 fr (`0.03 s`) | Intentional abrupt cut to demonstrate lack of raccords |
| `01:04–01:12` | Inside Diaporama (4 slides) | **Hard cuts (1 frame each)** | 1 fr each | None (deliberately broken continuity) |
| `01:13.8` | Toggles ON → Dark navy rings | **Bloom light-flash + Z-zoom** | 10 fr (`0.33 s`) | Bright white toggle glow bursts into spinning white rings |
| `01:15.8` | Headline → Rushing cards | **Z-fly-through** | 10 fr (`0.33 s`) | Center orb pulls camera forward |
| `01:17.1` | Rushing cards → `Script` card | **Card lock-in from Z-stream** | 9 fr (`0.30 s`) | One card from the cloud rotates flat to become `Script` |
| `01:19.6` | `Script` → `Voix off` | **Blur-swap morph** | 8 fr (`0.27 s`) | Same dark glass card frame; text dissolves into waveform |
| `01:21.5` | `Voix off` → Vector `mot` | **Z-push + waveform shrinks to bottom track** | 10 fr (`0.33 s`) | Waveform bar slides down to become the timeline track under `mot` |
| `01:26.2` | Timeline → MacBook | **Zoom-out into screen** | 11 fr (`0.37 s`) | Blue rectangle expands into MacBook screen |
| `01:28.8` | MacBook → iPhone | **Horizontal morph + aspect-ratio squash** | 10 fr (`0.33 s`) | Cobalt UI animation stays running continuously from laptop to phone |
| `01:31.2` | iPhone → Royal blue `REC` | **Object becomes background** | 10 fr (`0.33 s`) | Cobalt iPhone screen zooms to fill entire frame |
| `01:34.8` | `REC` → `?` icon | **Zoom-out through viewfinder frame** | 9 fr (`0.30 s`) | White viewfinder frame expands into light-lavender background |
| `01:36.6–01:44.4` | 5 use-case cards | **Vertical slide-swap (carousel)** | 8 fr (`0.27 s`) each | Right-hand vertical text list stays pinned; blue indicator bar slides down |
| `01:44.4` | Use cases → `Si ça s'explique` | **Whip-pan + dark navy sweep** | 9 fr (`0.30 s`) | Horizontal motion carries directly into headline |
| `01:47.3` | `ça s'anime.` → `100%` bar | **Light flash + line morph** | 9 fr (`0.30 s`) | Glowing underline under `ça s'anime.` becomes the horizontal progress bar |
| `01:51.4` | `100%` bar → Instagram DM bar | **Morph-expand** | 10 fr (`0.33 s`) | Horizontal progress bar inflates vertically into the white pill DM input bar |
| `01:55.1` | DM bar → Outro (`3C`) | **Royal-blue flood wipe** | 9 fr (`0.30 s`) | Navy circular send button / blue accent floods screen into royal-blue outro |

## 4. TEXT ANIMATION

* **Typography:** Clean neo-grotesque geometric sans-serif (**Inter / Plus Jakarta Sans / SF Pro Display** family).
  * Headlines: **Bold / SemiBold (600–700)**, tight tracking (`-0.03em` to `-0.04em`), height ~`10%–13%` of frame height (`~58–74 px` at `576p`, `~110–140 px` at `1080p`).
  * Pills & UI labels: **Medium / SemiBold (500–600)**, ~`4%–5%` of frame height (`~24–28 px` at `576p`).
* **Entrance Patterns (4 distinct modes):**
  1. **Per-word blur + opacity + micro-slide** (`00:02.5`, `00:16.8`, `00:28.5`, `01:45.0`): Each word enters staggered by `60–100 ms` synced to voice syllables, animating `opacity: 0 → 1`, `filter: blur(10px → 0px)`, `translateY: 12px → 0` (or `translateX: 18px → 0`) over `0.25–0.32 s` (`power3.out`).
  2. **Typing with vertical caret** (`00:08.0` `Texte`, `00:11.0` `Et du`, `01:53.0` `@troiscoups.fr`): Character-by-character reveal (`35–50 ms/char`) with a crisp `2 px` vertical cursor bar pulsing at the leading edge.
  3. **Gradient/mask light-sweep reveal** (`01:18.0` `Script` bullets): Text is unmasked left-to-right behind a glowing blue leading orb + `20 px` soft horizontal feather.
  4. **Rolling odometer counter** (`00:15.5` `60 i/s`, `01:48.0` `88% → 100%`): Digits roll vertically with vertical motion blur and `power3.out` deceleration on final integer.
* **Keyword Highlight Styles:**
  * **Glowing gradient underline:** `3–4 px` rounded bar growing left-to-right (`scaleX: 0 → 1`) with a bright white/blue hotspot orb at the tip (`00:03.8`, `00:17.8`, `00:34.0`, `00:37.0`, `01:46.2`).
  * **Pill capsules:** White pill (`#FFFFFF`, `border-radius: 999px`, soft diffuse shadow) on light backgrounds; dark frosted-glass pill (`rgba(15, 20, 40, 0.75)` + `1px solid rgba(255,255,255,0.18)`) on dark backgrounds.
  * **Strikethrough negation:** `2.5 px` white line shoots left-to-right through pill text (`Caméra`, `Décor`, `Acteur` at `00:05`, `REC` at `01:34`) while text opacity drops to `0.45`.
  * **Active-item vertical accent bar:** `4 px × 34 px` rounded cobalt bar (`#2B4BFF`) sliding smoothly down a stacked list (`01:36–01:44`).
* **Exits:** Text almost never fades out in place. It exits via **horizontal camera whip-pan** (stretching into directional blur), **card 3D flip**, or **quick blur-scale-down** (`scale: 1 → 0.94`, `blur: 0 → 12px`, `opacity: 1 → 0` over `0.20 s`).

## 5. OBJECTS AND MATERIALS

* **3D Devices (`00:00`, `00:12`, `01:26`, `01:39`):**
  * **iPhone & MacBook:** Matte dark anodized aluminum (`#14161F`), crisp specular silver-white rim highlights along chamfered edges, subtle screen spill glow on bezels.
  * **Silhouetted Real Hands (`00:13`, `01:27`, `01:29`, `01:40`):** High-contrast rim-lit human hands (near-black core with thin cool-white edge light) interacting with digital devices — adds tactile realism and human scale.
* **Glass & Matte UI Cards:**
  * **Dark theme:** `#0B0E18`–`#121626` at `82–90%` opacity, `backdrop-filter: blur(18px)`, `1 px` top/left specular border gradient (`rgba(255,255,255,0.22)` fading to `0.04`), soft outer drop shadow (`0 24px 60px rgba(0,0,0,0.55)`).
  * **Light theme:** Pure white `#FFFFFF` with `border-radius: 20–24px`, ultra-soft tinted ambient shadow (`0 18px 45px rgba(25, 45, 110, 0.12)`).
* **3D Primitive Accents (recurring motifs):**
  * **Frosted/glossy spheres:** Radial gradient from `#FFFFFF` hotspot → `#6D8DFF` midtone → `#1E33A8` core, with soft outer bloom (`box-shadow: 0 0 32px rgba(65,105,255,0.55)`).
  * **Floating rounded squares (squircles):** Cobalt blue (`#3250E8`), slight 3D tilt, blurred when in foreground/background depth planes.
* **Data & Audio UI Elements:**
  * **Waveforms:** `28–40` vertical rounded pill bars (`width: 3–4px`, `gap: 4px`), white with subtle blue outer glow; amplitude envelope follows a Gaussian bell curve modulated in real time.
  * **Bezier Curves & Timelines:** `2 px` cobalt strokes (`#2442D8`), diamond keyframe nodes (`rotate(45deg)` white squares with blue glow), crisp `1 px` vertical playhead with glowing top cap.
  * **Toggles:** Standard iOS-style pills (`56×32 px`), `#2540C8` active / `#D6DAE4` inactive, white knob with soft contact shadow.
* **Photography Treatment:**
  * High-contrast editorial minimalism: **desaturated B&W** (hands, glass cube, chrome disc, black chair) with lifted soft-grey studio backdrops (`#D8DCE2`), or **monochrome cobalt-blue duotone** (macro eye at `00:26`, chair at `01:33`). Only one brief color photo appears (moody teal cocktail at `01:43` to signify "Commerce"). Almost zero film grain — ultra-clean digital finish.
* **Depth of Field:** Background silk arcs and rear floating cards sit at `6–14 px` Gaussian blur; foreground floating squircles/orbs occasionally sit at `3–5 px` blur to frame the sharp midground focal plane.

## 6. MOTION BLUR AND DEPTH

* **Directional Motion Blur (Crucial Signature):**
  * Used aggressively on **every whip-pan, 3D card flip, fast object travel, and rolling counter** (`00:04.3`, `00:12.0`, `00:20.1`, `00:35.8`, `00:46.8`, `01:44.5`).
  * Direction always matches velocity vector: horizontal `blurX` (`18–45 px` equivalent) during whip-pans and `Vite` zipping; vertical `blurY` (`12–24 px`) during vertical card swaps (`00:22.5`, `01:37–01:43`) and odometer numbers.
  * **Ghost trails:** Used deliberately on the bouncing sphere (`00:02.0`, `01:28`, `01:30`) — 3 to 4 decaying translucent copies spaced along the arc (`opacity: 0.45, 0.25, 0.12`).
* **Where Text Stays Razor-Sharp:**
  * Once text lands in its reading window (`≥ 0.6 s`), blur is strictly **`0 px`**. Even while the camera slowly drifts or background bokeh moves, focal typography remains locked at full crispness so mobile viewers can read effortlessly.
* **Depth Planes (3-Layer Z-Stack):**
  1. **Far BG (`Z = -400px`):** Slowly drifting silk ribbons or radial gradient clouds (`blur: 15–30 px`).
  2. **Midground Focal Plane (`Z = 0px`):** Primary card, device, or headline (`blur: 0 px`).
  3. **Parallax Props (`Z = -120px` and `+80px`):** Floating 3D spheres, mini UI widgets, and secondary photo cards (`blur: 2–6 px`) moving at `0.6×` or `1.3×` camera speed.

## 7. SOUND DESIGN

### Music
* **Genre & Mood:** Modern minimal deep-electronic / future-corporate groove (clean, hypnotic, tech-luxury, inspired by Apple/Stripe product films).
* **Tempo:** **`~92 BPM`** (measured `92.3 BPM`), steady 4/4 pulse.
* **Key & Instruments:** Minor/dorian modern harmonic palette (cool, confident, not sad). Built on:
  * Tight muted electronic kick + crisp rim/snap percussion on beats 2 & 4.
  * Warm sub-bass synth pulse anchoring the groove.
  * Soft Rhodes/plucked electric-piano arpeggio + airy high synth pad.
* **Mix Level vs. Voice:** Music sits roughly **`-14 dB` to `-18 dB` below voice** with gentle sidechain/ducking in the `1–4 kHz` vocal presence band so the voice stays effortless to hear.
* **Dynamic Structure (Swells, Drops, Stops):**
  * `00:00.0–00:12.0`: Intro groove — minimal atmospheric pad + subtle low pulse, light percussion builds in around `00:07`.
  * `00:12.1`: **First full beat drop** when the laptop reveals and the palette turns royal blue (`Des mots qui arrivent...`).
  * `00:18.6–01:02.0`: Full steady groove with subtle filter sweeps on section shifts (`00:32`, `00:44`, `00:56`).
  * `01:03.2–01:13.0` (**The "Diaporama" Drop**): When the 4 toggles flip OFF, **all drums, bass, and SFX cut out completely** — leaving only a thin, hollow, static synth pad underneath the voice.
  * `01:13.8` (**Power-On Drop**): Rapid upward synth riser/whoosh (`On rallume`) slams the full beat and bass back in at `01:14.2`.
  * `01:44.5–01:59.5`: Final energetic lift through the CTA, resolving on a warm sustained chord tail at `01:59.5`.

### SFX Categories & Timecode Examples
Every single visual event has a dedicated micro-SFX layered on top of the music:
1. **Airy Whooshes / Whip Swishes:** Soft filtered white-noise/air swishes on every whip-pan and card flip (`00:02.0`, `00:04.3`, `00:12.0`, `00:20.1`, `00:35.8`, `00:55.9`, `01:44.5`). Pitch-shifted slightly higher on light backgrounds, deeper on dark navy.
2. **Tactile UI Ticks, Pops & Clicks:** Crisp muted wooden/glass pops when pills, icons, or cards land (`00:05.0–00:06.5` strikethrough ticks, `00:09.0` shapes popping in, `00:14.5` satellite cards, `00:38.0` dock highlight, `01:25.0` keyframe clicks, `01:36.6–01:43.5` use-case card swaps). Mechanical iOS-style toggle clicks (`01:02.0–01:03.2` four rapid descending clicks OFF; `01:13.0–01:13.6` four rapid ascending clicks ON).
3. **Typing / Keystroke Clacks:** Rapid soft mechanical/glassy key taps synced to character reveals (`00:08.0` `Texte`, `00:11.0` `Et du`, `01:52.8–01:54.5` `@troiscoups.fr`).
4. **Sub-Impacts & Bass Hits:** Tight, non-boomy sub-thuds (`50–80 Hz`) marking major thesis statements (`00:18.6` royal-blue flood, `00:25.5` eye macro lock, `00:27.5` constellation burst, `01:14.2` power-on, `01:55.2` brand outro).
5. **Risers & Glissandos:** Short `0.3–0.6 s` upward pitch sweeps before big transitions (`00:11.5`, `00:44.0`, `01:13.3` power-on swell, `01:47.5–01:49.0` progress bar rising to `100%` + chime ding on `100%`).
6. **Kinetic / Mechanical Whirs:** Subtle rapid ratchet/tick roll on the `60 i/s` odometer (`00:15.5`) and subtle Doppler swooshes on `Vite` zipping (`00:47.0`), contrasted with dry brittle clicks when demonstrating « sans flou, l'image saccade » (`00:49.0`).
7. **Sync Demonstration (`00:57.5–01:01.2`):** Crisp percussive snap/ping lands frame-accurately as the playhead hits the white diamond keyframe (`00:58.5`), then intentionally plays slightly early (`Avant`) and late (`Après`).

### Sync & Density
* **Frame-accurate alignment:** SFX transient peaks hit **exact frame 0** of visual impact (or `1–2 frames` / `33–66 ms` ahead of perceived impact for whooshes so the peak crests right at maximum velocity).
* **Background density & silences:** **Zero true silences** across the entire `00:00–02:00` runtime. Even in the "cut everything" segment (`01:03.7–01:12.7`), a quiet pad remains so the audio bed never feels broken, while the absence of drums and micro-SFX creates maximum contrast.

### Voiceover
* **Speaker:** French female voice, young-adult professional, warm, calm, articulate, confident (zero radio-announcer hype).
* **Pace:** Deliberate and rhythmic (~`2.25 words/s`), short declarative sentences (`4–8 words`), crisp `0.25–0.45 s` pauses between clauses.
* **Processing:** Close-mic studio clarity, tight high-pass filter (`~90 Hz`), smooth optical compression, subtle de-essing, light top-end air shelf (`+1.5 dB` around `10 kHz`), **virtually dry** (almost no audible room reverb).

## 8. RHYTHM

* **Total main beats:** 32 distinct visual beats in `120.0 s` → **Average shot length: `3.75 s`** (ranging from `1.3 s` punch beats to `9.0 s` for the intentional slow diaporama demo; excluding the diaporama, average beat length is **`3.45 s`**).
* **Micro-event density:** Within each `3.5 s` beat, a secondary visual change (word reveal, icon pop, underline sweep, card swap, counter tick) occurs every **`0.6–1.1 s`**.
* **Speech rate:** ~265 words over `118.5 s` = **`2.24 words/s` (~134 WPM)** — noticeably calmer than typical frenetic TikTok edits, letting visual polish carry the energy.
* **Longest static moment:** Outside the deliberate diaporama parody (`01:03.7–01:12.7`, where each static slide holds ~`2.0 s`), the longest low-motion hold is the final brand card (`01:57.5–01:59.9`, `~2.4 s`). Everywhere else, **nothing sits still for more than `0.5 s`**.
* **Retention Mechanics:**
  1. **Meta-hook (`00:00–00:21`):** Talks directly about the viewer's own behavior (*« Vous venez de vous arrêter… Et vous êtes toujours là »*) while visually demonstrating the exact craft.
  2. **Pattern-interrupt contrast (`01:02–01:14`):** Turns off all 4 techniques mid-video so the viewer physically *feels* the drop in quality, then snaps them back on — re-hooking attention at the 55% mark.
  3. **Macro-polarity alternation:** Alternates **Dark Navy / Black ↔ Light Lavender ↔ Royal Blue** every 1–3 shots to reset visual fatigue without jarring hard cuts.

## 9. THE 15 MOST IMPORTANT TECHNIQUES (ORDERED BY IMPACT)

1. **Strict 3-State Color Architecture (Dark / Light / Brand Anchor)**
   * **Recipe:** Restrict the entire video to 3 background states that alternate every 1–3 beats:
     * *Obsidian/Deep Navy:* radial gradient `#0F1638` (center) → `#060816` (edge) or `#020308` silk.
     * *Light Lavender:* radial gradient `#F3F5FA` → `#E6EBF5` with soft `#DCE3F8` blurred clouds.
     * *Royal Cobalt Accent:* radial gradient `#2B3E99` → `#1B2B8A` (used sparingly for hooks, key takeaways, and outro).
     * Never use pure `#000000` or flat `#FFFFFF` backgrounds.

2. **Asymmetric "Slow–Fast–Slow" Easing Everywhere**
   * **Recipe:** Ban `linear` and default `ease`. Use GSAP `power4.out` (`cubic-bezier(0.16, 1, 0.3, 1)`) for entrances (`0.35–0.55 s`), `expo.inOut` (`cubic-bezier(0.87, 0, 0.13, 1)`) for whip-pans (`0.27–0.37 s`), and `back.out(1.15)` only for tiny UI pills/icons. Never let an element start abruptly or stop dead.

3. **Zero Hard Cuts — Continuity-Carrying "Raccords"**
   * **Recipe:** Every beat transition (`8–12 frames` at `30 fps` / `0.27–0.40 s`) must carry 1 surviving element into the next shot: an expanding pill becomes the next background (`scale: 1 → 25`), an underline becomes a progress bar, a circular object match-cuts into a circular pupil, or a card flips `180°` on `rotateY`.

4. **Frame-Accurate Micro-SFX Layered Over a 92 BPM Groove**
   * **Recipe:** Place a `92 BPM` minimal electronic track at `-16 dB` under a dry close-mic voice. Trigger a subtle `15–60 ms` UI pop/tick on **every** card/pill/bullet arrival, a filtered noise whoosh peaking at the midpoint of every whip-pan, and a `60 Hz` sub-hit on color-state switches.

5. **Velocity-Matched Directional Motion Blur (While Keeping Resting Text Crisp)**
   * **Recipe:** During whip-pans or fast slides (`0.27–0.35 s`), apply directional blur via SVG `<feGaussianBlur stdDeviation="28 0">` (horizontal) or `"0 20"` (vertical) peaking at velocity max (`t = 0.5`) and dropping cleanly to `0` when text settles.

6. **Per-Word Staggered Blur-In Typography Synced to Speech**
   * **Recipe:** Split headlines into word `<span>`s. Trigger each word on its exact voiceover timestamp: `fromTo({ opacity: 0, y: 12, filter: 'blur(10px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.28, ease: 'power3.out' })`. Font: Inter/Plus Jakarta Sans `700`, `letter-spacing: -0.03em`.

7. **Perpetual Micro-Camera Life (Anti-Static Rule)**
   * **Recipe:** Wrap every scene in a camera container running a continuous subtle drift (`scale: 1.0 → 1.04` over `4 s`, `ease: 'none'`) plus floating props on `sine.inOut` (`y: ±6px`, `duration: 3.5 s`). Nothing remains frozen for more than `0.5 s`.

8. **3-Plane Z-Parallax & Selective Depth of Field**
   * **Recipe:** Set `perspective: 1200px` on the stage. Layer background silk/glows at `translateZ(-300px)` (`blur(16px)`), hero card/text at `translateZ(0px)` (`blur(0px)`), and 2–3 decorative spheres/mini-cards at `translateZ(-100px)` or `+70px` (`blur(3px)`).

9. **Glowing Specular Borders & Multi-Layer Soft Shadows on Cards**
   * **Recipe:** Dark glass cards: `background: rgba(12, 16, 30, 0.85)`, `backdrop-filter: blur(18px)`, `border: 1px solid rgba(255, 255, 255, 0.16)`, `border-radius: 20px`, `box-shadow: 0 24px 60px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.2)`. Light cards: `#FFFFFF`, `box-shadow: 0 18px 45px rgba(25, 45, 110, 0.12)`.

10. **Glowing Accent Underlines & Leading Light Orbs**
    * **Recipe:** Emphasize key phrases with a `3.5 px` rounded bar (`linear-gradient(90deg, #253EAC, #7EA2FF, #FFFFFF)`) animating `scaleX: 0 → 1` (`0.45 s`, `power3.out`) with an `8 px` white circular head (`box-shadow: 0 0 16px 4px #5C85FF`).

11. **Organic 3D Silk/Ribbon Background Shaders (Dark Scenes)**
    * **Recipe:** Instead of flat dark backgrounds, render 3–5 large overlapping semi-transparent curved strokes/ribbons in Canvas/WebGL (`rgba(255,255,255,0.06)` rim fading to `0`, `blur(10px)`) drifting slowly (`rotate` + `translate`) at `10–15 px/s`.

12. **High-Contrast Editorial B&W / Duotone Photography Inside UI Frames**
    * **Recipe:** Treat all photos uniformly — either high-contrast desaturated B&W (`filter: grayscale(1) contrast(1.15)`) or cobalt duotone (`mix-blend-mode: luminosity` over `#1E38B8`) inside `border-radius: 18px` cards — so photos blend seamlessly with vector UI.

13. **Tactile Device & Real-Hand Anchors**
    * **Recipe:** Ground abstract UI animations by placing them inside 3D-tilted matte devices (`rotateY: -12°`, `rotateX: 5°`) held or tapped by dark rim-lit silhouetted hands (`00:13`, `01:27`, `01:29`, `01:40`).

14. **Ghost-Trail Motion Echoes on Hero Orbs**
    * **Recipe:** When a glowing sphere moves across a UI card (`00:02`, `01:28`, `01:30`), render 3–4 trailing clones delayed by `2, 4, 6 frames` with `opacity: 0.4, 0.22, 0.1` and `scale: 0.92, 0.84, 0.76` to amplify perceived smoothness at `30 fps`.

15. **Intentional Contrast Moment (Audio + Motion Drop)**
    * **Recipe:** For dramatic proof or mid-video re-engagement (`01:03–01:13`), strip the scene simultaneously to flat `#E4E5EA`, `0 px` shadows, `linear` motion, `1-frame` hard cuts, and drumless audio — then snap all effects back ON with a `0.35 s` bloom flash and bass drop.
