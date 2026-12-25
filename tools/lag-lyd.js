/* Lager lydfilene til lekene og filmene: én MP3 per setning i lyd/, pluss lyd/indeks.js og lyd/replikker.csv.

   Kjør fra prosjektmappa, med stemmen fra et referanseopptak (Chatterbox):
     LYD_PY=/sti/til/python  LYD_REFERANSE=/sti/til/opptak.wav  node tools/lag-lyd.js
   eller med den eldre maskinstemmen (Piper):
     LYD_MOTOR=piper  LYD_PY=/sti/til/python  PIPER_MODELL=/sti/til/no_NO-talesyntese-medium.onnx  node tools/lag-lyd.js

   Krever Python med pakken chatterbox-tts (eller piper-tts) og ffmpeg. Filer som finnes fra før, lages ikke
   på nytt. Sett LYD_PAA_NYTT=1 for å lage alle på nytt, for eksempel når stemmen byttes.
   Kjør tools/sjekk_lyd.py etterpå: den hører gjennom klippene og sier fra om noen ikke stemmer med teksten.

   LYD_BARE_FERDIGE=1 lager ingen nye lydfiler. Indeksen får da bare setningene som har en fil i lyd/,
   og resten leses med enhetens talesyntese. Brukes når bare noen av klippene er klare. */

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { execFileSync } = require('child_process');
const { alleSetninger } = require('./replikker.js');

const rot = path.resolve(__dirname, '..');
const lyd = path.join(rot, 'lyd');
fs.mkdirSync(lyd, { recursive: true });

const poster = alleSetninger().map((tekst) => ({ tekst, fil: crypto.createHash('sha1').update(tekst).digest('hex').slice(0, 10) }));
const mangler = poster.filter((p) => process.env.LYD_PAA_NYTT === '1' || !fs.existsSync(path.join(lyd, p.fil + '.mp3')));

const bareFerdige = process.env.LYD_BARE_FERDIGE === '1';
if (mangler.length && !bareFerdige) {
  const piper = process.env.LYD_MOTOR === 'piper';
  const py = process.env.LYD_PY, kilde = piper ? process.env.PIPER_MODELL : process.env.LYD_REFERANSE;
  if (!py || !kilde) { console.error(`${mangler.length} lydfiler mangler. Sett LYD_PY og ${piper ? 'PIPER_MODELL' : 'LYD_REFERANSE'} for å lage dem.`); process.exit(1); }
  const tmp = fs.mkdtempSync(path.join(require('os').tmpdir(), 'barnebrok-lyd-'));
  fs.writeFileSync(path.join(tmp, 'liste.json'), JSON.stringify(mangler));
  execFileSync(py, ['-I', path.join(__dirname, piper ? 'piper_setninger.py' : 'chatterbox_setninger.py'), kilde, path.join(tmp, 'liste.json'), tmp], { stdio: 'inherit' });
  for (const p of mangler) {
    // Klipp bort stillhet foran og bak, og hev nivået litt uten at det klipper.
    const filter = 'silenceremove=start_periods=1:start_silence=0.04:start_threshold=-48dB,areverse,silenceremove=start_periods=1:start_silence=0.10:start_threshold=-48dB,areverse,volume=5dB,alimiter=limit=0.94';
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', path.join(tmp, p.fil + '.wav'), '-af', filter, '-ac', '1', '-ar', piper ? '22050' : '24000', '-b:a', '64k', path.join(lyd, p.fil + '.mp3')]);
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
for (const p of poster) if (!bareFerdige || fs.existsSync(path.join(lyd, p.fil + '.mp3'))) filer[p.tekst] = p.fil;
fs.writeFileSync(path.join(lyd, 'indeks.js'),
  '/* Laget av tools/lag-lyd.js. Kobler hver setning lekene kan si, til en lydfil i denne mappa. */\n'
  + `window.BB_LYD = ${JSON.stringify({ aktiv, stemme, filer }, null, 0)};\n`);
fs.writeFileSync(path.join(lyd, 'replikker.csv'), 'fil;tekst\n' + poster.map((p) => `${p.fil}.mp3;${p.tekst}`).join('\n') + '\n');
console.log(bareFerdige ? `${poster.length} setninger, ${Object.keys(filer).length} med lydfil, aktiv: ${aktiv}`
  : `${poster.length} setninger, ${mangler.length} nye lydfiler, aktiv: ${aktiv}`);
