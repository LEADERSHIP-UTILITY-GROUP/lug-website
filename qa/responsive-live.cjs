const {chromium}=require('playwright');
const fs=require('node:fs/promises');
const assert=require('node:assert/strict');
const url='https://lug.io/who-we-are/';
const sizes=[['desktop',1920,1080,false],['laptop',1280,800,false],['small-laptop',1024,768,false],['tablet',768,1024,true],['phone',390,844,true],['small-phone',360,640,true],['phone-landscape',844,390,true]];
(async()=>{
 await fs.mkdir('qa/screenshots',{recursive:true});
 const browser=await chromium.launch({headless:true});
 const probe=await browser.newPage();
 let fresh=false;
 for(let i=0;i<25;i++){try{await probe.goto(url,{waitUntil:'domcontentloaded',timeout:15000});fresh=await probe.locator('.wwa-advisor').count()===1;if(fresh)break;}catch(e){console.warn(e.message)}await new Promise(r=>setTimeout(r,6000));}
 await probe.close();assert.ok(fresh,'Advisor live on ordinary URL');
 const fails=[];
 for(const [label,width,height,mobile] of sizes){
  const ctx=await browser.newContext({viewport:{width,height},deviceScaleFactor:1,isMobile:mobile,hasTouch:mobile,reducedMotion:'reduce'});
  const page=await ctx.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
  try{
   const res=await page.goto(url,{waitUntil:'domcontentloaded',timeout:30000});
   assert.equal(res.status(),200);assert.match(res.headers()['cache-control'],/no-cache/);assert.match(res.headers()['cf-cache-status'],/DYNAMIC|BYPASS/);
   await page.evaluate(()=>Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,5000))]));
   await page.evaluate(()=>Promise.race([Promise.all([...document.images].map(i=>i.decode().catch(()=>{}))),new Promise(r=>setTimeout(r,10000))]));
   assert.equal(await page.locator('.wwa-team h2').textContent(),'Our team');
   assert.deepEqual(await page.locator('.wwa-founder h3').allTextContents(),['James','William','Joshua Billstein']);
   assert.equal(await page.locator('.wwa-advisor .role').textContent(),'Legal Advisor');
   assert.equal(await page.locator('.wwa-advisor .bio').textContent(),'Joshua advises LUG on legal and governance matters, including business relationships, contracts and operational risk.');
   const v=await page.evaluate(()=>({compact:matchMedia('(max-width:820px)').matches,narrow:matchMedia('(max-width:360px)').matches,scroll:document.documentElement.scrollWidth,client:document.documentElement.clientWidth,images:[...document.images].map(i=>({loaded:i.complete&&i.naturalWidth>0})),wrappers:[...document.querySelectorAll('.wrap')].map(e=>[Math.round(e.getBoundingClientRect().left),Math.round(e.getBoundingClientRect().width)]),cards:[...document.querySelectorAll('.wwa-founder')].map(e=>{const r=e.getBoundingClientRect(),img=e.querySelector('img'),ir=img.getBoundingClientRect();return{x:r.x,y:r.y,width:r.width,height:r.height,iw:ir.width,ih:ir.height,nh:img.naturalHeight,nw:img.naturalWidth}})}));
   assert.ok(v.scroll<=v.client+1,'No horizontal overflow');assert.ok(v.images.length===8&&v.images.every(x=>x.loaded),'All 8 images load');assert.ok(v.wrappers.every(x=>x[0]===v.wrappers[0][0]&&x[1]===v.wrappers[0][1]),'Wrappers aligned');
   const [j,w,a]=v.cards;assert.ok(a.y>Math.max(j.y,w.y),'Advisor below founders');assert.equal(Math.round(a.x),Math.round(j.x));assert.ok(v.compact?w.y>j.y:Math.abs(w.y-j.y)<1);
   for(const c of [j,w,a]){assert.equal(c.iw,v.narrow?80:v.compact?96:108);assert.ok(Math.abs(c.ih-c.iw*c.nh/c.nw)<1,'Portrait proportions preserved')}
   assert.deepEqual(errors,[]);
   await page.screenshot({path:'qa/screenshots/'+label+'-wwa.png',fullPage:true,animations:'disabled',timeout:15000});
   if(v.compact){await page.locator('.nav-toggle').click();assert.equal(await page.locator('.nav-toggle').getAttribute('aria-expanded'),'true');await page.locator('.nav-toggle').click();assert.equal(await page.locator('.nav-toggle').getAttribute('aria-expanded'),'false');}
   console.log('PASS '+label+' '+JSON.stringify(v.cards));
  }catch(e){fails.push(label+': '+e.message);console.error('FAIL '+label+': '+e.message)}
  await ctx.close();
 }
 await browser.close();console.log('RESPONSIVE RESULT: '+(sizes.length-fails.length)+'/'+sizes.length+' passed');if(fails.length)process.exitCode=1;
})().catch(e=>{console.error(e);process.exitCode=1;});
