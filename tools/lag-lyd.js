/* Lager lydfilene til lekene: én MP3 per setning i lyd/, pluss lyd/indeks.js og lyd/replikker.csv.

   Kjør fra prosjektmappa:
     PIPER_PY=/sti/til/python  PIPER_MODELL=/sti/til/no_NO-talesyntese-medium.onnx  node tools/lag-lyd.js

   Krever Python med pakken piper-tts, stemmemodellen (rhasspy/piper-voices på Hugging Face) og ffmpeg.
   Filer som finnes fra før, lages ikke på nytt. Slik kan en innspilt menneskestemme legges inn:
   spill inn setningene i lyd/replikker.csv, lagre dem med samme filnavn, og kjør skriptet igjen. */

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { execFileSync } = require('child_process');
const { alleSetninger } = require('./replikker.js');

const rot = path.resolve(__dirname, '..');
const lyd = path.join(rot, 'lyd');
fs.mkdirSync(lyd, { recursive: true });

const poster = alleSetninger().map((tekst) => ({ tekst, fil: crypto.createHash('sha1').update(tekst).digest('hex').slice(0, 10) }));
const mangler = poster.filter((p) => !fs.existsSync(path.join(lyd, p.fil + '.mp3')));

if (mangler.length) {
  const { PIPER_PY, PIPER_MODELL } = process.env;
  if (!PIPER_PY || !PIPER_MODELL) { console.error(`${mangler.length} lydfiler mangler. Sett PIPER_PY og PIPER_MODELL for å lage dem.`); process.exit(1); }
  const tmp = fs.mkdtempSync(path.join(require('os').tmpdir(), 'barnebrok-lyd-'));
  fs.writeFileSync(path.join(tmp, 'liste.json'), JSON.stringify(mangler));
  execFileSync(PIPER_PY, ['-I', path.join(__dirname, 'piper_setninger.py'), PIPER_MODELL, path.join(tmp, 'liste.json'), tmp], { stdio: 'inherit' });
  for (const p of mangler) {
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', path.join(tmp, p.fil + '.wav'), '-ac', '1', '-ar', '22050', '-b:a', '48k', path.join(lyd, p.fil + '.mp3')]);
  }
}

// Rydd bort lydfiler som ikke lenger brukes.
const iBruk = new Set(poster.map((p) => p.fil + '.mp3'));
for (const f of fs.readdirSync(lyd)) if (f.endsWith('.mp3') && !iBruk.has(f)) fs.unlinkSync(path.join(lyd, f));

// «aktiv» bestemmer om lekene og filmene bruker lydfilene. Verdien beholdes fra forrige kjøring.
// Sett LYD_AKTIV=1 eller LYD_AKTIV=0 for å endre den.
const indeksfil = path.join(lyd, 'indeks.js');
const forrige = fs.existsSync(indeksfil) && /"aktiv":true/.test(fs.readFileSync(indeksfil, 'utf8'));
const aktiv = process.env.LYD_AKTIV ? process.env.LYD_AKTIV === '1' : forrige;
const stemme = process.env.LYD_STEMME || 'Maskinstemme';

const filer = {};
for (const p of poster) filer[p.tekst] = p.fil;
fs.writeFileSync(path.join(lyd, 'indeks.js'),
  '/* Laget av tools/lag-lyd.js. Kobler hver setning lekene kan si, til en lydfil i denne mappa. */\n'
  + `window.BB_LYD = ${JSON.stringify({ aktiv, stemme, filer }, null, 0)};\n`);
fs.writeFileSync(path.join(lyd, 'replikker.csv'), 'fil;tekst\n' + poster.map((p) => `${p.fil}.mp3;${p.tekst}`).join('\n') + '\n');
console.log(`${poster.length} setninger, ${mangler.length} nye lydfiler, aktiv: ${aktiv}`);
