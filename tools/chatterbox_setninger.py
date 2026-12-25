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
from chatterbox.models.t3.inference import alignment_stream_analyzer as asa

# Kontrollen som følger med modellen, krasjer på svært korte tekster som «en» og «to».
# Da lar vi modellen gå videre uten den. tools/sjekk_lyd.py hører gjennom klippene etterpå.
_step = asa.AlignmentStreamAnalyzer.step


def _trygg_step(self, logits, next_token=None):
    try:
        return _step(self, logits, next_token=next_token)
    except Exception:
        return logits


asa.AlignmentStreamAnalyzer.step = _trygg_step

referanse, liste, ut = sys.argv[1], sys.argv[2], Path(sys.argv[3])
ut.mkdir(parents=True, exist_ok=True)
poster = [p for p in json.loads(Path(liste).read_text(encoding="utf-8")) if not (ut / (p["fil"] + ".wav")).exists()]
print(len(poster), "setninger gjenstår", flush=True)
if poster:
    modell = ChatterboxMultilingualTTS.from_pretrained(device="cuda" if torch.cuda.is_available() else "cpu")
    # Stemmen hentes fra referanseopptaket én gang, og brukes for alle setningene.
    modell.prepare_conditionals(referanse, exaggeration=0.5)
    start = time.time()
    feilet = []
    for i, post in enumerate(poster, 1):
        tekst = post["tekst"]
        if not tekst.endswith((".", "!", "?")):
            tekst = tekst[0].upper() + tekst[1:] + "."      # enkeltord som «en» leses som «En.»
        try:
            # Rolig tempo og lav temperatur gir jevnere uttale.
            lyd = modell.generate(tekst, language_id="no", cfg_weight=0.4, exaggeration=0.5, temperature=0.7)
            ta.save(str(ut / (post["fil"] + ".del.wav")), lyd, modell.sr, format="wav", encoding="PCM_S", bits_per_sample=16)
            (ut / (post["fil"] + ".del.wav")).rename(ut / (post["fil"] + ".wav"))
        except Exception as feil:      # én setning som feiler, skal ikke stoppe resten
            feilet.append(post["tekst"])
            print("FEILET:", post["tekst"], type(feil).__name__, flush=True)
        if i % 10 == 0 or i == len(poster):
            print(i, "av", len(poster), "etter", round((time.time() - start) / 60, 1), "min", flush=True)
    if feilet:
        print(len(feilet), "setninger feilet og mangler lydfil", flush=True)
print("ferdig", flush=True)
