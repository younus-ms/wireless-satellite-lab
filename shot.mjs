// أداة الفحص البصري: تفتح الملف في كروم بلا واجهة، تختبر محطات، وتصوّرها.
//   node shot.mjs check 1-10        → تقرير لكل محطة في اللغتين
//   node shot.mjs shot 5 ar /tmp/x.png
import puppeteer from 'puppeteer-core';
import fs from 'node:fs';

const CHROME = '/usr/bin/google-chrome';
const FILE = 'file:///workspace/wslab/Wireless-Satellite-Lab.html';
const mode = process.argv[2] || 'check';

const browser = await puppeteer.launch({
  executablePath: CHROME, headless: 'new',
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--force-device-scale-factor=1']
});

async function inspect(page, num, lang) {
  const errors = [];
  const onErr = (m) => { if (m.type() === 'error') errors.push(m.text().slice(0, 300)); };
  page.on('console', onErr);
  page.on('pageerror', (e) => errors.push('pageerror: ' + String(e).slice(0, 300)));
  await page.goto(FILE + '?lang=' + lang + '#/s' + num, { waitUntil: 'load' });
  await new Promise(r => setTimeout(r, 700));
  const info = await page.evaluate(() => {
    const cv = document.querySelector('canvas');
    let colors = 0, w = 0, h = 0;
    if (cv) {
      w = cv.width; h = cv.height;
      const c = cv.getContext('2d');
      const d = c.getImageData(0, 0, w, h).data;
      const set = new Set();
      for (let i = 0; i < d.length; i += 4 * 97) set.add(d[i] + ',' + d[i + 1] + ',' + d[i + 2]);
      colors = set.size;
    }
    const met = [...document.querySelectorAll('.metric')].map(m => ({
      label: m.querySelector('.m-lab').textContent.trim(),
      value: m.querySelector('.m-num').textContent.trim()
    }));
    return {
      h1: (document.querySelector('.station h1') || {}).textContent || '',
      canvas: { w, h, colors },
      metrics: met,
      takeaway: (document.querySelector('.takeaway .tx') || {}).textContent || '',
      controls: document.querySelectorAll('.ctl').length
    };
  });
  page.off('console', onErr);
  return { num, lang, errors, ...info };
}

if (mode === 'check') {
  const parts = (process.argv[3] || '1-10').split('-').map(Number);
  const a = parts[0], b = parts.length > 1 ? parts[1] : parts[0];
  const langs = (process.argv[4] || 'ar,en').split(',');
  const page = await browser.newPage();
  await page.setViewport({ width: 1400, height: 1000 });
  for (let n = a; n <= b; n++) {
    for (const lang of langs) {
      const r = await inspect(page, n, lang);
      const bad = [];
      if (r.errors.length) bad.push('ERR ' + r.errors.join(' | '));
      if (!r.canvas.colors || r.canvas.colors < 8) bad.push('canvas blank (' + r.canvas.colors + ' colors)');
      if (r.metrics.some(m => m.value === '—' || m.value === '')) bad.push('metric empty');
      if (!r.takeaway.trim()) bad.push('no takeaway');
      console.log(`s${n} ${lang} | ${r.h1.slice(0, 46)} | colors=${r.canvas.colors} | ${r.metrics.map(m => m.label + '=' + m.value).join(' · ')} ${bad.length ? '| FAIL: ' + bad.join('; ') : '| ok'}`);
    }
  }
} else if (mode === 'shot') {
  const num = Number(process.argv[3] || 1), lang = process.argv[4] || 'ar', out = process.argv[5] || '/tmp/shot.png';
  const page = await browser.newPage();
  await page.setViewport({ width: 1400, height: 1000, deviceScaleFactor: 1 });
  const r = await inspect(page, num, lang);
  await page.screenshot({ path: out });
  console.log(JSON.stringify(r));
} else if (mode === 'home') {
  const lang = process.argv[3] || 'ar', out = process.argv[4] || '/tmp/home.png';
  const page = await browser.newPage();
  await page.setViewport({ width: 1400, height: 1200, deviceScaleFactor: 1 });
  await page.goto(FILE + '?lang=' + lang, { waitUntil: 'load' });
  await new Promise(r => setTimeout(r, 500));
  await page.screenshot({ path: out });
  console.log('home shot', out);
}
await browser.close();
