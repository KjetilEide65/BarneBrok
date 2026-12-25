/* Lagrer filmene i data/filmer.js som MP4 i film/, med fortellerstemme og bildetekst.
   Filmen spilles i en nettleser og tas opp, og lydfilene legges på etter tidslinjen spilleren fører.

   Kjør fra prosjektmappa:  node tools/lag-film.js [id ...]
   Krever Playwright med Chromium og ffmpeg. Lydfilene må være laget først (tools/lag-lyd.js). */

const { chromium } = require('playwright');
const { execFileSync } = require('child_process');
const http = require('http');
const fs = require('fs');
const os = require('os');
const path = require('path');

const rot = path.resolve(__dirname, '..');
global.window = global;
require(path.join(rot, 'data/filmer.js'));
const alle = Object.keys(global.BBS.filmer);
const valgt = process.argv.slice(2).length ? process.argv.slice(2) : alle;

const TYPER = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2', '.svg': 'image/svg+xml' };
const server = http.createServer((req, res) => {
  const fil = path.join(rot, decodeURIComponent(req.url.split('?')[0].split('#')[0]));
  if (!fil.startsWith(rot) || !fs.existsSync(fil) || fs.statSync(fil).isDirectory()) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'Content-Type': TYPER[path.extname(fil)] || 'application/octet-stream' });
  fs.createReadStream(fil).pipe(res);
});

const REN = `.topp, .fot, .sidehode, .stegprikker, main section, .merker, #filmstart { display: none !important; }
  main { padding: 0 !important; } .wrap { max-width: none !important; padding: 0 !important; } .stack, .stack-l { gap: 0 !important; }
  body { background: #212c60 !important; } .filmramme { border: none !important; max-width: none !important; }
  .filmtekst { color: #fff; text-align: center; margin: 0 !important; width: 100% !important; box-sizing: border-box; padding: 0 262px; height: 100px; min-height: 0; max-width: none; font-size: 28px; display: grid; place-items: center;
    background: url(logo/akademiet-realfagsskole-liggende-hvit.svg) no-repeat 32px center / 200px auto; }`;

(async () => {
  await new Promise((ok) => server.listen(0, ok));
  const port = server.address().port;
  const browser = await chromium.launch();
  fs.mkdirSync(path.join(rot, 'film'), { recursive: true });
  for (const id of valgt) {
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'barnebrok-film-'));
    const storrelse = { width: 1280, height: 820 };
    const ctx = await browser.newContext({ viewport: storrelse, recordVideo: { dir: tmp, size: storrelse } });
    const start = Date.now();
    const page = await ctx.newPage();
    await page.goto(`http://localhost:${port}/film.html#${id}`);
    await page.evaluate(() => document.fonts.ready);
    await page.click('#filmstart');
    await page.addStyleTag({ content: REN });
    await page.waitForFunction(() => document.body.dataset.filmferdig === '1', null, { timeout: 180000 });
    await page.waitForTimeout(900);
    const { origo, klipp } = await page.evaluate(() => ({ origo: performance.timeOrigin, klipp: BBFILM.tidslinje.slice() }));
    await ctx.close();
    const webm = path.join(tmp, fs.readdirSync(tmp).find((f) => f.endsWith('.webm')));

    // Videoen starter omtrent da siden ble opprettet. Klipp bort tiden før filmen begynner.
    const tid = (k) => (origo - start + k.t) / 1000;
    const fra = Math.max(0, tid(klipp[0]) - 0.6);
    const args = ['-v', 'error', '-y', '-ss', fra.toFixed(3), '-i', webm];
    for (const k of klipp) args.push('-i', path.join(rot, 'lyd', k.fil + '.mp3'));
    const filter = klipp.map((k, i) => { const ms = Math.round((tid(k) - fra) * 1000); return `[${i + 1}:a]adelay=${ms}|${ms}[a${i}]`; }).join(';')
      + ';' + klipp.map((_, i) => `[a${i}]`).join('') + `amix=inputs=${klipp.length}:normalize=0:duration=longest[lyd]`;
    args.push('-filter_complex', filter, '-map', '0:v', '-map', '[lyd]', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '24', '-preset', 'medium',
      '-r', '30', '-c:a', 'aac', '-b:a', '96k', '-ar', '44100', '-movflags', '+faststart', path.join(rot, 'film', id + '.mp4'));
    execFileSync('ffmpeg', args);
    console.log(id, 'ferdig,', klipp.length, 'lydklipp');
  }
  await browser.close();
  server.close();
})();
