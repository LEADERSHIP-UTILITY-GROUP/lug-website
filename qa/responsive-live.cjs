const { chromium } = require('playwright');
const fs = require('node:fs/promises');
const assert = require('node:assert/strict');
const base='https://lug.io/';
const keys=["membership","financial","website","events","communications","documents","support"];
const desc={"membership":"A centralized membership roster with integrated dues administration, renewal tracking and a branded portal for member self-service.","financial":"Direct visibility into association finances, from individual transactions and cash balances to annual budget performance.","website":"Manage your association’s public website by describing the changes you want, reviewing the results, and approving what goes live. No need to learn a website editor or manage the underlying technology.","events":"Coordinated event management from initial scheduling through registration, attendance and distribution of materials.","communications":"Member communications integrated with membership and event records, reducing the need to maintain separate mailing lists and manage routine correspondence manually.","documents":"A central repository for association records and compliance obligations, preserving institutional knowledge across leadership transitions.","support":"Optional professional management services that allow association leaders to delegate administrative responsibilities while retaining oversight through the LUG platform."};
const bullets=["Migration of an existing website, preserving its design and association-owned web address","Plain-language updates to content, imagery and pages, from routine edits to full redesigns","Preview and approval before publication, with version history and the ability to undo changes","Managed website hosting and domain configuration"];
const homeIntro='You stepped into association leadership because of your expertise and commitment to your profession. Managing finances, updating your website, and maintaining membership records shouldn’t demand more of your time than the work that brought you there.';
const homeTech='From finances and membership to website management, events and everyday administration, a more straightforward way to keep your association running.';
const wwdHero='LUG provides association leaders with a console for financial and administrative oversight, a branded member portal, public website management and optional professional management services.';
const sizes=[['desktop',1920,1080,false],['laptop',1280,800,false],['small-laptop',1024,768,false],['tablet',768,1024,true],['phone',390,844,true],['small-phone',360,640,true],['phone-landscape',844,390,true]];
async function loaded(page,url){
 const res=await page.goto(url,{waitUntil:'domcontentloaded',timeout:30000});
 assert.equal(res.status(),200);
 assert.match(res.headers()['cache-control']||'',/no-cache/i);
 assert.match(res.headers()['cf-cache-status']||'',/DYNAMIC|BYPASS/i);
 await page.evaluate(()=>Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,5000))]));
 await page.evaluate(()=>Promise.race([Promise.all([...document.images].map(i=>i.decode().catch(()=>{}))),new Promise(r=>setTimeout(r,10000))]));
}
async function layout(page,n){
 const v=await page.evaluate(()=>({width:innerWidth,compact:matchMedia('(max-width:820px)').matches,menu:getComputedStyle(document.querySelector('.nav-toggle')).display!=='none',scroll:document.documentElement.scrollWidth,client:document.documentElement.clientWidth,wrappers:[...document.querySelectorAll('.wrap')].map(e=>[Math.round(e.getBoundingClientRect().left),Math.round(e.getBoundingClientRect().width)]),images:[...document.images].map(i=>({loaded:i.complete&&i.naturalWidth>0,ratio:Math.abs(i.clientWidth/i.clientHeight-i.naturalWidth/i.naturalHeight)<0.04}))}));
 assert.ok(v.scroll<=v.client+1,'No horizontal overflow');assert.ok(v.wrappers.every(w=>w[0]===v.wrappers[0][0]&&w[1]===v.wrappers[0][1]),'Wrappers aligned');assert.ok(v.images.length===n&&v.images.every(i=>i.loaded&&i.ratio),'Images loaded, proportions preserved');assert.equal(v.menu,v.compact);return v;
}
(async()=>{
 await fs.mkdir('qa/screenshots',{recursive:true});
 const browser=await chromium.launch({headless:true});
 const probe=await browser.newPage();
 let fresh=false;
 for(let i=0;i<25;i++){
   try{await probe.goto(base+'what-we-do/',{waitUntil:'domcontentloaded',timeout:15000});fresh=await probe.locator('#panel-website').count()===1;if(fresh)break;}catch(e){console.warn(e.message)}
   await new Promise(r=>setTimeout(r,6000));
 }
 await probe.close();assert.ok(fresh,'Website release visible at ordinary URL');
 let failures=[];
 for(const [label,width,height,mobile] of sizes){
  const ctx=await browser.newContext({viewport:{width,height},deviceScaleFactor:1,isMobile:mobile,hasTouch:mobile,reducedMotion:'reduce'});
  const page=await ctx.newPage();const errors=[];const svgResponses=[];page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.url().includes('/icons/website.svg'))svgResponses.push(r.status())});
  try{
    await loaded(page,base);
    assert.equal(await page.locator('.intro .section-body p').textContent(),homeIntro);assert.equal(await page.locator('.module-summary article:first-child p').textContent(),homeTech);
    assert.equal(await page.locator('.offering .textlink').getAttribute('href'),'what-we-do/');
    const home=await layout(page,5);
    await page.screenshot({path:'qa/screenshots/'+label+'-home.png',fullPage:true,timeout:15000,animations:'disabled'});
    if(home.compact){await page.locator('.nav-toggle').click();assert.equal(await page.locator('.nav-toggle').getAttribute('aria-expanded'),'true');await page.locator('.nav-toggle').click();assert.equal(await page.locator('.nav-toggle').getAttribute('aria-expanded'),'false');}
    await loaded(page,base+'what-we-do/');
    await page.locator('.capability-selector.is-enhanced').waitFor({state:'visible'});
    assert.equal(await page.locator('.capabilities-hero .section-body p').textContent(),wwdHero);
    const v=await layout(page,2); 
    assert.deepEqual(await page.locator('.capability-panel').evaluateAll(els=>els.map(e=>e.id)),keys);
    assert.deepEqual(await page.locator('.module-tab').evaluateAll(els=>els.map(e=>e.hash.slice(1))),keys);
    assert.ok(await page.locator('#panel-membership').isVisible());
    assert.equal(await page.locator('.module-rail').isVisible(),!v.compact);
    for(const key of keys){
      const selector=v.compact?'#acc-'+key:'#tab-'+key;
      if(key!=='membership')await page.locator(selector).click();
      assert.ok(await page.locator('#panel-'+key).isVisible(),key+' is visible');
      assert.equal(await page.locator(selector).getAttribute(v.compact?'aria-expanded':'aria-selected'),'true');
      assert.equal(await page.locator('#panel-'+key+' p').textContent(),desc[key]);
      assert.equal(await page.locator('.panel-content:visible').count(),1);
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+1),'No overflow: '+key);
      if(key==='website'){
        assert.deepEqual(await page.locator('#panel-website li').allTextContents(),bullets);
        const mask=await page.locator(selector+' .module-glyph').evaluate(e=>getComputedStyle(e).maskImage);
        assert.match(mask,/website\.svg\?h=006a6c1ecb/);
        const iconRes=await page.request.get(base+'assets/images/icons/website.svg?h=006a6c1ecb');
        assert.equal(iconRes.status(),200);assert.match(iconRes.headers()['content-type'],/svg/);assert.match(await iconRes.text(),/viewBox="0 0 24 24"/);
        await page.screenshot({path:'qa/screenshots/'+label+'-website.png',fullPage:true,timeout:15000,animations:'disabled'});
      }
    }
    assert.deepEqual(errors,[]);
    console.log('PASS '+label+' home + WWD: 7 modules, viewport '+v.width+', accordion '+v.compact+', SVG '+svgResponses.join(','));
  }catch(e){failures.push(label+': '+e.message);console.error('FAIL '+label+': '+e.message)}
  await ctx.close();
 }
 await browser.close();console.log('RESPONSIVE RESULT: '+(sizes.length-failures.length)+'/'+sizes.length+' viewport checks (two pages, seven modules each) passed');if(failures.length)process.exitCode=1;
})().catch(e=>{console.error(e);process.exitCode=1;});
