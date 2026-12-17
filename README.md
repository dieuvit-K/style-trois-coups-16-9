# Style Trois Coups 16:9 (cinéma) : skill pour Claude Code

Un skill pour fabriquer des vidéos de motion design en 16:9 (1920x1080, 60 i/s), dans un style cinéma inspiré des vidéos de l'agence Trois Coups, **sur n'importe quel sujet**.

Le style en bref :
- un seul décor bleu nuit, éclairé par un halo qui suit l'objet important ;
- des objets en verre qui arrivent en perspective 3D puis font la mise au point ;
- des mots qui arrivent un par un sur la voix ;
- de longues phrases filmées en travelling, puis la caméra recule pour tout montrer ;
- des transitions vers l'avant : orbe de lumière, coup de fouet, plongée ;
- une nappe musicale douce, avec un petit bruit sec pour chaque action à l'écran ;
- une fin avec photo de profil, coupée 1 à 2 s après la dernière phrase.

Version 2 (17 décembre 2026) : refaite à partir d'une analyse image par image et d'une analyse Gemini de la vidéo de référence de 2 min 04 : 3 états de décor (soie noire, lavande, bleu roi) reliés par des raccords, téléphone et ordinateur 3D, photos noir et blanc ou teintées bleu, texte tapé, compteur à rouleaux, interrupteurs, ondes, musique groove 92 BPM générée, un bruit par action.

> Ce n'est pas un produit de l'agence Trois Coups. On reprend une façon d'animer, jamais leur nom, leur logo, leurs textes ni leurs images.

## Installation

1. Copier le dossier dans `~/.claude/skills/style-trois-coups-16-9`.
2. Outils nécessaires :
   - Node.js avec `npx hyperframes` (rendu) et Playwright (captures de contrôle) ;
   - ffmpeg ;
   - Python 3 avec `faster-whisper` (horaires des mots) ;
   - une clé API Gemini dans `GEMINI_API_KEY` (voix, gratuit avec quota).
3. Moteur de sons : cloner https://github.com/whaleyxbt/claude-motion dans `~/tools/claude-motion` (module `sfx`).
4. Script de voix : `scripts/voice.py` appelle un petit script `tts.py` (Gemini TTS, usage `python tts.py <texte> <sortie.wav> <voix>`, consigne de style lue dans `TTS_STYLE`). Il est fourni dans `scripts/tts.py` (variable `TC_TTS` pour en utiliser un autre).
5. La photo de profil du modèle (`template/assets/img/profil.jpg`) est celle du compte Le Raconteur : remplacez-la par la vôtre.

Ensuite, il suffit de demander à Claude Code « une vidéo Trois Coups 16:9 sur <sujet> ». Le mode d'emploi complet est dans `SKILL.md`.

## Contenu

- `SKILL.md` : les 10 règles du style, la méthode pas à pas, l'API du moteur, les pièges connus.
- `template/` : projet de départ (démo de 22 s de tous les gestes, moteur `tc16-engine.js`, styles `tc16.css`, feuille de sons). Ajouter 3 vraies photos `photo1.jpg` à `photo3.jpg` dans `template/assets/img/` (non fournies pour raison de licence).
- `references/analyse-reference-gemini.md` : analyse complète de la vidéo de référence.
- `scripts/groove.py` : la musique de fond (92 BPM).
- `examples/raconteur-v3/` : la vidéo validée (scènes, sons, texte).
- `scripts/` : voix, mixage, captures de contrôle, rendu.

## Licences des fichiers tiers

- GSAP (`template/assets/lib/gsap.min.js`) : licence standard GreenSock, gratuite (https://gsap.com/standard-license).
- Police Inter (`template/assets/fonts/Inter.ttf`) : SIL Open Font License 1.1 (https://github.com/rsms/inter).
