const { chromium } = require('playwright');
const fs = require('node:fs/promises');
const assert = require('node:assert/strict');
const expected=["Intuitive software and optional management services for the professionals who lead associations.","LUG combines intuitive software and professional services to simplify the day-to-day business of running an association.","Leading a professional association should be a rewarding extension of your career, not another job. LUG gives you the tools and support to manage those responsibilities efficiently.","Whether you’re exploring a better way to manage your association or interested in working with us, we’d like to hear from you."];
const sizes=[['desktop',1920,1080,false],['laptop',1280,800,false],['small-laptop',1024,768,false],['tablet',768,1024,true],['phone',390,844,true],['small-phone',360,640,true],['phone-landscape',844,390,true]];
const selectors=['.hero .section-body p:not(.sub)','.offering .section-body > p','.close .section-body > p:nth-of-type(1)','.close .section-body > p:nth-of-type(2)'];
(async()=>{
 await fs.mkdir('qa/screenshots',{recursive:true});
 const browser=await chromium.launch({headless:true});
 const probe=await browser.newPage();
 let fresh=false;
 for(let i=0;i<15;i++){
   try {await probe.goto('https://lug.io/',{waitUntil:'domcontentloaded',timeout:15000});fresh=(await probe.locator(selectors[0]).textContent())===expected[0];if(fresh)break;}catch(e){console.warn('Waiting for release: '+e.message)}
   await new Promise(r=>setTimeout(r,6000));
 }
 await probe.close();assert.ok(fresh,'Approved hero live on ordinary URL');
 const failures=[];
 for(const [label,width,height,mobile] of sizes){
   const ctx=await browser.newContext({viewport:{width,height},deviceScaleFactor:1,isMobile:mobile,hasTouch:mobile,reducedMotion:'reduce'});
   const page=await ctx.newPage();
   try{
     const res=await page.goto('https://lug.io/',{waitUntil:'domcontentloaded',timeout:30000});
     assert.equal(res.status(),200);
     await page.locator('main').waitFor({state:'visible'});
     await page.evaluate(()=>Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,5000))]));
     await page.evaluate(()=>Promise.race([Promise.all([...document.images].map(i=>i.decode().catch(()=>{}))),new Promise(r=>setTimeout(r,10000))]));
     for(let i=0;i<selectors.length;i++)assert.equal(await page.locator(selectors[i]).textContent(),expected[i]);
     const v=await page.evaluate(()=>({viewport:[innerWidth,innerHeight],clientWidth:document.documentElement.clientWidth,scrollWidth:document.documentElement.scrollWidth,compact:matchMedia('(max-width:820px)').matches,menu:getComputedStyle(document.querySelector('.nav-toggle')).display!=='none',wrappers:[...document.querySelectorAll('.wrap')].map(e=>[Math.round(e.getBoundingClientRect().left),Math.round(e.getBoundingClientRect().width)]),images:[...document.images].map(i=>({loaded:i.complete&&i.naturalWidth>0}))}));
     assert.ok(v.scrollWidth<=v.clientWidth+1,'No horizontal overflow');assert.ok(v.images.length===5&&v.images.every(x=>x.loaded),'All five images load');assert.ok(v.wrappers.every(w=>w[0]===v.wrappers[0][0]&&w[1]===v.wrappers[0][1]),'Wrappers aligned');assert.equal(v.menu,v.compact);
     const nav=['what-we-do/','who-we-serve/','who-we-are/'];
     for(const href of nav)assert.equal(await page.locator('#site-links a[href="'+href+'"]').count(),1);
     assert.equal(await page.locator('.close a.cta').getAttribute('href'),'contact/');
     assert.equal(await page.locator('#phrase').textContent(),'yourself.');
     await page.screenshot({path:'qa/screenshots/'+label+'-home.png',fullPage:true,timeout:15000,animations:'disabled'});
     if(v.compact){await page.locator('.nav-toggle').click();assert.equal(await page.locator('.nav-toggle').getAttribute('aria-expanded'),'true');await page.locator('.nav-toggle').click();assert.equal(await page.locator('.nav-toggle').getAttribute('aria-expanded'),'false');}
     console.log('PASS '+label+' '+JSON.stringify(v)+' '+JSON.stringify({'cache-control':res.headers()['cache-control'],'cf-cache-status':res.headers()['cf-cache-status']}));
   }catch(e){failures.push(label+': '+e.message);console.error('FAIL '+label+': '+e.message)}
   await ctx.close();
 }
 await browser.close();console.log('RESPONSIVE RESULT: '+(sizes.length-failures.length)+'/'+sizes.length+' passed');if(failures.length)process.exitCode=1;
})().catch(e=>{console.error(e);process.exitCode=1;});