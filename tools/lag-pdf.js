/* Lager PDF-ene i utskrift/ fra de samme sidene som vises i nettleseren.
   Kjør fra prosjektmappa:  node tools/lag-pdf.js
   Krever Playwright med Chromium (npm i -D playwright). */

const { chromium } = require('playwright');
const path = require('path');

(async () => {
  const rot = path.resolve(__dirname, '..');
  const url = (fil) => 'file://' + path.join(rot, fil);
  const ut = (fil) => path.join(rot, 'utskrift', fil);
  const browser = await chromium.launch();
  const page = await browser.newPage();
  const klar = async () => { await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(150); };
  const pdf = (fil) => page.pdf({ path: ut(fil), preferCSSPageSize: true, printBackground: true });
  await page.emulateMedia({ media: 'print' });

  // Ett ark per PDF, og alle arkene samlet.
  await page.goto(url('utskrift.html')); await klar();
  const ark = await page.evaluate(() => BBS.ark.map((a) => a.id));
  await pdf('BarneBrok-alle-ark.pdf');
  for (const id of ark) {
    await page.goto(url('utskrift.html') + '#' + id);
    await page.reload(); await klar();
    await pdf(`${id}.pdf`);
  }

  // Instruksjonsheftet: del 3 og 4.
  await page.goto(url('hefte.html')); await klar();
  await pdf('BarneBrok-instruksjonshefte.pdf');

  // Mentorkurset: alle modulene, med svarene åpne.
  await page.goto(url('mentor.html')); await klar();
  await page.evaluate(() => {
    document.querySelectorAll('[data-modul]').forEach((m) => { m.hidden = false; });
    document.querySelectorAll('details').forEach((d) => { d.open = true; });
  });
  await pdf('BarneBrok-mentorkurs.pdf');

  await browser.close();
  console.log('Laget', ark.length + 3, 'PDF-er i utskrift/');
})();
