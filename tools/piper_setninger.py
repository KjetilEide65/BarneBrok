"""Leser en JSON-liste [{"fil": "...", "tekst": "..."}] og lager én WAV per setning med Piper.
Brukes av tools/lag-lyd.js.  Kall: python piper_setninger.py <modell.onnx> <liste.json> <utmappe>"""
import json
import sys
import wave
from pathlib import Path

from piper import PiperVoice
from piper.config import SynthesisConfig

modell, liste, ut = sys.argv[1], sys.argv[2], Path(sys.argv[3])
stemme = PiperVoice.load(modell, config_path=modell + ".json")
# Litt langsommere enn normalt, slik en voksen snakker til et lite barn.
oppsett = SynthesisConfig(length_scale=1.12)
for post in json.loads(Path(liste).read_text(encoding="utf-8")):
    with wave.open(str(ut / (post["fil"] + ".wav")), "wb") as w:
        stemme.synthesize_wav(post["tekst"], w, syn_config=oppsett)
print("ferdig")
