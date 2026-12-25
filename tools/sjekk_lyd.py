"""Hører gjennom lydfilene med talegjenkjenning (faster-whisper) og sammenligner med teksten.
Brukes fordi replikkene lages av en modell som en sjelden gang hopper over eller legger til ord.

Kall: python sjekk_lyd.py <liste.json> <mappe med wav> <rapport.json>
Skriver en rapport med alle klipp som ikke stemmer godt nok, og avslutter med antallet."""
import difflib
import json
import re
import subprocess
import sys
from pathlib import Path

import numpy as np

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
    # ffmpeg gjør om til 16 kHz mono, som talegjenkjenneren vil ha.
    raa = subprocess.run(["ffmpeg", "-v", "error", "-i", str(fil), "-ac", "1", "-ar", "16000", "-f", "f32le", "-"], capture_output=True, check=True).stdout
    lyd = np.frombuffer(raa, dtype=np.float32)
    # Lengden regnes fra første til siste lyd, uten stillheten rundt.
    hoy = np.flatnonzero(np.abs(lyd) > 0.012)
    sek = (hoy[-1] - hoy[0]) / 16000 if len(hoy) else 0.0
    deler, _ = modell.transcribe(lyd, language="no", beam_size=5, condition_on_previous_text=False)
    hort = " ".join(d.text for d in deler).strip()
    a, b = normaliser(p["tekst"]), normaliser(hort)
    likhet = difflib.SequenceMatcher(None, a, b).ratio()
    if len(a.split()) == 1 and b.split()[:1] == a.split() and len(b.split()) <= 2:
        likhet = 1.0          # enkeltord: holder at ordet høres først, og nesten alene
    grunn = None
    if likhet < 0.8:
        grunn = "tekst"
    elif sek > 0.5 and len(p["tekst"]) / sek > 26:
        grunn = "for fort"
    elif sek > max(1.6, len(p["tekst"]) * 0.16 + 1.0):
        grunn = "for lang"
    if grunn:
        avvik.append({**p, "hort": hort, "likhet": round(likhet, 2), "sek": round(sek, 1), "grunn": grunn})
    if i % 50 == 0:
        print(i, "av", len(poster), "sjekket,", len(avvik), "avvik", flush=True)
Path(rapport).write_text(json.dumps(avvik, ensure_ascii=False, indent=1), encoding="utf-8")
print("avvik:", len(avvik), "av", len(poster), flush=True)
