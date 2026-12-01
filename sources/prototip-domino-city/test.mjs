import puppeteer from 'puppeteer-core';
const exe = process.argv[2], url = process.argv[3];
const b = await puppeteer.launch({executablePath: exe, args: ['--no-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader']});
const p = await b.newPage(); await p.setViewport({width: 540, height: 960});
const errs = []; p.on('pageerror', e => errs.push(String(e))); p.on('console', m => m.type()==='error' && errs.push(m.text()));
await p.goto(url); await new Promise(r => setTimeout(r, 1500));
const s = 0.5;
for (const x of [270, 400, 530, 700, 810]) { await p.mouse.click(x*s, 1200*s); await new Promise(r => setTimeout(r, 150)); }
await p.screenshot({path: 'shot_build.png'});
await p.mouse.click(540*s, 1750*s);
await new Promise(r => setTimeout(r, 2200)); await p.screenshot({path: 'shot_run.png'});
await new Promise(r => setTimeout(r, 9000)); await p.screenshot({path: 'shot_end.png'});
const res = await p.evaluate(() => ({result: window.__game?.result, down: window.__game?.targets.map(t => t.down), left: window.__game?.left}));
console.log(JSON.stringify(res), 'errors:', errs.length ? errs : 'none');
await b.close();
