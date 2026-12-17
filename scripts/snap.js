// Captures d'images clés : node snap.js <dossier_projet> <dossier_sortie> t1 t2 ...  (Chromium local du VPS)
const { chromium } = require('playwright'); const path = require('path'); const fs = require('fs');
(async () => {
  const [proj, out, ...ts] = process.argv.slice(2); fs.mkdirSync(out, {recursive:true});
  const exe = process.env.HOME + '/.cache/ms-playwright/chromium_headless_shell-1243/chrome-headless-shell-linux-arm64/chrome-headless-shell';
  const b = await chromium.launch(fs.existsSync(exe) ? {executablePath: exe, args:['--no-sandbox']} : {});
  const VW = +(process.env.TC_W || 1920), VH = +(process.env.TC_H || 1080);
  const p = await b.newPage({ viewport: { width: VW, height: VH } });
  p.on('pageerror', e => console.log('ERREUR PAGE', e.message)); p.on('console', m => { if (m.type()==='error') console.log('CONSOLE', m.text()); });
  await p.goto('file://' + path.resolve(proj, 'index.html'), {waitUntil:'domcontentloaded'});
  // ne jamais renvoyer la timeline ni document.fonts depuis evaluate (blocage)
  await p.evaluate(() => Promise.race([document.fonts.ready.then(()=>1), new Promise(r=>setTimeout(r,3000))]));
  await p.waitForTimeout(300);
  for (const t of ts.map(Number)) { await p.evaluate(t => { window.__timelines.main.seek(t, false); return 1; }, t);
    await p.screenshot({ path: path.join(out, `m_${t.toFixed(2)}.png`) }); }
  await b.close();
})();
