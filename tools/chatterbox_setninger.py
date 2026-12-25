"""Leser en JSON-liste [{"fil": "...", "tekst": "..."}] og lager én WAV per setning med
Chatterbox (flerspråklig) på norsk, i stemmen fra et referanseopptak.

Kall: python chatterbox_setninger.py <referanse.flac|wav> <liste.json> <utmappe>

Filer som finnes fra før, hoppes over, så skriptet kan startes på nytt der det stoppet.
Krever pakken chatterbox-tts. Uten grafikkort tar hver setning 15–25 sekunder."""
import json
import sys
import time
from pathlib import Path

import torch
import torchaudio as ta
from chatterbox.mtl_tts import ChatterboxMultilingualTTS

referanse, liste, ut = sys.argv[1], sys.argv[2], Path(sys.argv[3])
ut.mkdir(parents=True, exist_ok=True)
poster = [p for p in json.loads(Path(liste).read_text(encoding="utf-8")) if not (ut / (p["fil"] + ".wav")).exists()]
print(len(poster), "setninger gjenstår", flush=True)
if poster:
    modell = ChatterboxMultilingualTTS.from_pretrained(device="cuda" if torch.cuda.is_available() else "cpu")
    # Stemmen hentes fra referanseopptaket én gang, og brukes for alle setningene.
    modell.prepare_conditionals(referanse, exaggeration=0.5)
    start = time.time()
    for i, post in enumerate(poster, 1):
        # Rolig tempo og lav temperatur gir jevnere uttale.
        lyd = modell.generate(post["tekst"], language_id="no", cfg_weight=0.4, exaggeration=0.5, temperature=0.7)
        ta.save(str(ut / (post["fil"] + ".wav.del")), lyd, modell.sr, format="wav")
        (ut / (post["fil"] + ".wav.del")).rename(ut / (post["fil"] + ".wav"))
        if i % 10 == 0 or i == len(poster):
            print(i, "av", len(poster), "etter", round((time.time() - start) / 60, 1), "min", flush=True)
print("ferdig", flush=True)
