"""Hører gjennom lydfilene med talegjenkjenning (faster-whisper) og sammenligner med teksten.
Brukes fordi replikkene lages av en modell som en sjelden gang hopper over eller legger til ord.

Kall: python sjekk_lyd.py <liste.json> <mappe med wav> <rapport.json>
Skriver en rapport med alle klipp som ikke stemmer godt nok, og avslutter med antallet."""
import difflib
import json
import re
import sys
import wave
from pathlib import Path

from faster_whisper import WhisperModel

liste, mappe, rapport = sys.argv[1], Path(sys.argv[2]), sys.argv[3]
SIFFER = {"0": "null", "1": "en", "2": "to", "3": "tre", "4": "fire", "5": "fem", "6": "seks", "7": "sju", "8": "åtte", "9": "ni", "10": "ti"}
LIKE = {"ett": "en", "et": "en", "én": "en", "syv": "sju", "skålen": "skåla", "brødskiven": "brødskiva", "pæren": "pæra", "gulrota": "gulroten"}


def normaliser(t):
    t = re.sub(r"[^\wæøåÆØÅ ]", " ", t.lower())
    return " ".join(LIKE.get(SIFFER.get(o, o), SIFFER.get(o, o)) for o in t.split())


modell = WhisperModel("medium", device="cpu", compute_type="int8", cpu_threads=4)
avvik = []
poster = json.loads(Path(liste).read_text(encoding="utf-8"))
for i, p in enumerate(poster, 1):
    fil = mappe / (p["fil"] + ".wav")
    if not fil.exists():
        avvik.append({**p, "hort": None, "likhet": 0, "grunn": "mangler"})
        continue
    with wave.open(str(fil)) as w:
        sek = w.getnframes() / w.getframerate()
    deler, _ = modell.transcribe(str(fil), language="no", beam_size=5, condition_on_previous_text=False,
                                 initial_prompt="Bamsen og kaninen deler epler, jordbær og gulrøtter. En, to, tre, fire, fem, seks.")
    hort = " ".join(d.text for d in deler).strip()
    a, b = normaliser(p["tekst"]), normaliser(hort)
    likhet = difflib.SequenceMatcher(None, a, b).ratio()
    tegn_per_sek = len(p["tekst"]) / max(sek, 0.1)
    grunn = None
    if likhet < 0.8:
        grunn = "tekst"
    elif sek > 1.2 and (tegn_per_sek > 26 or tegn_per_sek < 4):
        grunn = "tempo"
    elif sek > max(4.0, len(p["tekst"]) * 0.25):
        grunn = "for lang"
    if grunn:
        avvik.append({**p, "hort": hort, "likhet": round(likhet, 2), "sek": round(sek, 1), "grunn": grunn})
    if i % 50 == 0:
        print(i, "av", len(poster), "sjekket,", len(avvik), "avvik", flush=True)
Path(rapport).write_text(json.dumps(avvik, ensure_ascii=False, indent=1), encoding="utf-8")
print("avvik:", len(avvik), "av", len(poster), flush=True)
