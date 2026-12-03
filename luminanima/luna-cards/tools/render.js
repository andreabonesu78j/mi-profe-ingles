const { chromium } = require('playwright'); const fs=require('fs'); const D=process.argv[2];
(async()=>{ const b=await chromium.launch(); const p=await b.newPage({viewport:{width:350,height:600},deviceScaleFactor:2});
 await p.goto('file://'+D+'/card.html'); await p.evaluate(()=>document.fonts.load('600 20px Cormorant'));
 const cards=JSON.parse(fs.readFileSync(D+'/cards.json'));
 const only=process.argv[3]?process.argv[3].split(','):null;
 const svg=fs.readFileSync(D+'/back.svg','utf8');
 const jobs=[{key:'back',back:true,svg},...cards];
 for(const c of jobs){ if(only&&!only.includes(c.key))continue;
  await p.evaluate(c=>render(c),c); await p.evaluate(()=>Promise.all([document.fonts.ready,...[...document.images].map(i=>i.decode&&i.decode())]));
  await p.waitForTimeout(c.back?150:120);
  await p.locator('#wrap').screenshot({path:D+'/png/'+c.key+'.png',omitBackground:true}); }
 await b.close(); })();
