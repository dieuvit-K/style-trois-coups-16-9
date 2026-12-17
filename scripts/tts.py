# Voice-over with the Gemini API (GEMINI_API_KEY of the PC), without the browser.
# Usage: python -I tts.py <text.txt> <output.wav> [voice] [model]
#   default voice: Bodi; default model: gemini-3.8-flash-tts (checked 2026-11-15).
# Careful:
#   - the style instruction is often READ ALOUD at the start: transcribe, then cut before the 1st word of the text;
#   - keep the style instruction short and IN FRENCH for a French voice-over (in English, the voice mixes
#     languages and repeats sentences);
#   - write numbers in words in the text ("treize euros", "huit mille francs CFA").
import base64, json, os, sys, urllib.error, urllib.request, wave

textfile, out = sys.argv[1], sys.argv[2]
voice = sys.argv[3] if len(sys.argv) > 3 else "Bodi"
model = sys.argv[4] if len(sys.argv) > 4 else "gemini-3.8-flash-tts"
STYLE = os.environ.get("TTS_STYLE", "Lis ce texte en français comme une pub radio, avec énergie et le sourire, rythme rapide")  # TTS_STYLE: other tone

text = open(textfile, encoding="utf-8").read()
body = {"contents": [{"parts": [{"text": STYLE + " :\n\n" + text}]}],
        "generationConfig": {"responseModalities": ["AUDIO"],
                             "speechConfig": {"voiceConfig": {"prebuiltVoiceConfig": {"voiceName": voice}}}}}
req = urllib.request.Request(
    f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent",
    data=json.dumps(body).encode(),
    headers={"Content-Type": "application/json", "x-goog-api-key": os.environ["GEMINI_API_KEY"]})
try:
    r = json.load(urllib.request.urlopen(req, timeout=300))
except urllib.error.HTTPError as e:
    print("ERREUR", e.code, e.read()[:600].decode(errors="replace")); sys.exit(1)
part = r["candidates"][0]["content"]["parts"][0]["inlineData"]
data = base64.b64decode(part["data"])
if data[:4] == b"RIFF":          # already a full WAV: do not add a header
    open(out, "wb").write(data)
else:                             # raw PCM 24 kHz mono 16-bit
    w = wave.open(out, "wb"); w.setnchannels(1); w.setsampwidth(2); w.setframerate(24000); w.writeframes(data); w.close()
print("ok", out)
