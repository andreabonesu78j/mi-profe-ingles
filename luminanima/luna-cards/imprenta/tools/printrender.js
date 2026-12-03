const { chromium } = require('playwright'); const fs=require('fs'); const D=process.argv[2]; const OUT=process.argv[3];
(async()=>{ const b=await chromium.launch(); const p=await b.newPage({viewport:{width:299,height:499},deviceScaleFactor:3});
 await p.goto('file://'+D+'/print.html'); await p.evaluate(()=>Promise.all([document.fonts.load('600 20px Cormorant'),document.fonts.load('400 20px Cormorant'),document.fonts.load('400 10px Manrope')]));
 const cards=JSON.parse(fs.readFileSync(D+'/cards.json'));
 const only=process.argv[4]?process.argv[4].split(','):null;
 const jobs=[{key:'00-reverso',kind:'back',svg:fs.readFileSync(D+'/print/back_print.svg','utf8')},
  {key:'portada',kind:'cover',emblem:fs.readFileSync(D+'/print/emblem.svg','utf8')},
  {key:'info',kind:'info',qr:fs.readFileSync(D+'/qr.html','utf8')},
  ...cards.map(c=>({...c,kind:'front',out:String(c.id+1).padStart(2,'0')+'-'+c.slug}))];
 for(const c of jobs){ if(only&&!only.includes(c.key))continue;
  await p.evaluate(c=>render(c),c); await p.waitForTimeout(150);
  await p.locator('#canvas').screenshot({path:OUT+'/'+(c.out||c.key)+'.png'}); }
 await b.close(); })();
