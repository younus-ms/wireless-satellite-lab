import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome', headless:'new', args:['--no-sandbox']});
const p = await b.newPage();
p.on('console', async (m) => { if (m.type()==='error') { const out=[]; for (const a of m.args()) { try { out.push(JSON.stringify(await a.jsonValue())); } catch(e){ out.push(a.toString()); } } console.log('CONSOLE', out.join(' ')); } });
p.on('pageerror', e => console.log('PAGEERROR', e.message));
await p.goto('file:///workspace/wslab/Wireless-Satellite-Lab.html?lang=en#/s13', {waitUntil:'load'});
await new Promise(r=>setTimeout(r,900));
await b.close();
