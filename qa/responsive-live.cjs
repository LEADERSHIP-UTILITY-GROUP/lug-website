const { chromium } = require('playwright');
const fs = require('node:fs/promises');
const assert = require('node:assert/strict');
const routes = ['what-we-do/'];
const approvedHero="LUG gives association leaders direct oversight of financial and administrative operations through a leadership console, complemented by a branded member portal and optional professional management services.";
const approvedPanels=[["membership","A centralized membership roster with integrated dues administration, renewal tracking and a branded portal for member self-service.",["Individual and institutional memberships with configurable membership types","Searchable member directory, CSV import and export, and membership status management","Dues administration with visibility into payments and outstanding renewals","Member self-service for membership information, events and resources"]],["financial","Direct visibility into association finances, from individual transactions and cash balances to annual budget performance.",["Bank account connectivity and bank statement uploads","Transaction categorization and consolidated account balances","Monthly and annual financial reporting with actual results versus budget","Plain-language treasury summaries and organized financial records for accountant review"]],["events","Coordinated event management from initial scheduling through registration, attendance and distribution of materials.",["Central calendar for in-person, virtual and hybrid events, including recurring series","Integrated registration, ticketing, attendance, capacity management and waitlists","Member access to event recordings and materials through the member portal"]],["communications","Member communications integrated with membership and event records, reducing the need to maintain separate mailing lists and manage routine correspondence manually.",["Association-wide announcements and targeted communications to selected member groups","Reusable templates for welcome, renewal and event messages","Automated reminders and accessible delivery history"]],["documents","A central repository for association records and compliance obligations, preserving institutional knowledge across leadership transitions.",["Organized bylaws, board minutes, financial records and other association documents","Role-based access for members, officers and administrators","Tracking of filing deadlines, completion status and supporting documentation"]],["support","Optional professional management services that allow association leaders to delegate administrative responsibilities while retaining oversight through the LUG platform.",["Financial administration and reporting","Membership administration and routine communications","Records management and recurring administrative responsibilities"]]];
const sizes = [
  ['laptop',1280,800,false], ['small-laptop',1024,768,false],
  ['tablet',768,1024,true], ['phone',390,844,true],
  ['small-phone',360,640,true], ['phone-landscape',844,390,true]
];
(async () => {
  await fs.mkdir('qa/screenshots', {recursive:true});
  const browser=await chromium.launch({headless:true});
  // Wait for ordinary production URL to show the approved release.
  const probe=await browser.newPage();
  let fresh=false;
  for(let i=0;i<15;i++){
    try { await probe.goto('https://lug.io/what-we-do/',{waitUntil:'domcontentloaded',timeout:15000});
      fresh=(await probe.locator('.capabilities-hero p').textContent())===approvedHero;
      if(fresh) break;
    } catch(e){console.warn('Waiting for live release: '+e.message);}
    await new Promise(r=>setTimeout(r,6000));
  }
  await probe.close();
  assert.ok(fresh,'Approved hero is live at ordinary URL');
  const failures=[];
  for (const [mode,width,height,mobile] of sizes) {
    const context=await browser.newContext({viewport:{width,height},deviceScaleFactor:1,isMobile:mobile,hasTouch:mobile});
    for (const route of routes) {
      const page=await context.newPage();
      const label=mode+'/'+(route||'home').replaceAll('/','');
      try {
        const response=await page.goto('https://lug.io/'+route,{waitUntil:'domcontentloaded',timeout:30000});
        assert.equal(response.status(),200);
        await page.locator('main').waitFor({state:'visible'});
        await page.evaluate(()=>Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,5000))]));
        await page.evaluate(()=>Promise.race([Promise.all([...document.images].map(i=>i.decode().catch(()=>{}))),new Promise(r=>setTimeout(r,10000))]));
        const v=await page.evaluate(()=>{
          const d=document.documentElement, compact=matchMedia('(max-width:820px)').matches;
          const wraps=[...document.querySelectorAll('.wrap')].map(e=>({left:Math.round(e.getBoundingClientRect().left),width:Math.round(e.getBoundingClientRect().width)}));
          const selector=s=>document.querySelector(s);
          const grid=s=>selector(s)?getComputedStyle(selector(s)).gridTemplateColumns:null;
          return {viewport:[innerWidth,innerHeight],clientWidth:d.clientWidth,scrollWidth:d.scrollWidth,compact,
            wrappers:wraps,loaded:[...document.images].every(i=>i.complete&&i.naturalWidth>0),
            menu:getComputedStyle(selector('.nav-toggle')).display!=='none',
            principles:grid('.wwa-principle-grid'),sectors:grid('.sector-grid'),careers:grid('.careers-grid'),
            contact:grid('.inquiry-form'),verifyWidth:selector('#turnstile-widget')?.getBoundingClientRect().width,
            accordions:!!selector('.accordion-toggle')&&!selector('.accordion-toggle').hidden};
        });
        assert.equal(v.loaded,true,'all images loaded');
        assert.ok(v.scrollWidth<=v.clientWidth+1,'horizontal overflow '+v.scrollWidth+' vs '+v.clientWidth);
        assert.ok(v.wrappers.every(w=>w.left===v.wrappers[0].left&&w.width===v.wrappers[0].width),'wrapper alignment');
        assert.equal(v.menu,v.compact,'responsive navigation');
        if(route==='who-we-are/') assert.equal(v.principles.trim().split(/\s+/).length,v.compact?1:3);
        if(route==='who-we-serve/') assert.equal(v.sectors.trim().split(/\s+/).length,v.compact?2:3);
        if(route==='careers/') assert.equal(v.careers.trim().split(/\s+/).length,v.compact?1:3);
        if(route==='contact/') {
          assert.equal(v.contact.trim().split(/\s+/).length,width<=480?1:2);
          assert.ok(v.verifyWidth>150,'verification container fits');
        }
        if(route==='what-we-do/') {
          assert.equal(v.accordions,v.compact);
          assert.equal(await page.locator('.capabilities-hero p').textContent(),approvedHero);
          console.log('Cache headers '+JSON.stringify({'cache-control':response.headers()['cache-control'],'cf-cache-status':response.headers()['cf-cache-status']}));
          for(const [id,intro,bullets] of approvedPanels) {
            const panel=page.locator('#panel-'+id);
            if(!(await panel.isVisible())) await page.locator((v.compact?'#acc-':'#tab-')+id).click();
            await panel.waitFor({state:'visible'});
            assert.equal(await panel.locator('p').textContent(),intro);
            assert.deepEqual(await panel.locator('li').allTextContents(),bullets);
            assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+1),'No horizontal overflow in '+id);
            await page.screenshot({path:'qa/screenshots/'+mode+'-'+id+'.png',fullPage:true,timeout:15000,animations:'disabled'});
          }
          if(!(await page.locator('#panel-membership').isVisible())) await page.locator(v.compact?'#acc-membership':'#tab-membership').click();
        }
        if (v.compact && route==='') {
          await page.locator('.nav-toggle').click(); assert.equal(await page.locator('.nav-toggle').getAttribute('aria-expanded'),'true');
          await page.locator('.nav-toggle').click(); assert.equal(await page.locator('.nav-toggle').getAttribute('aria-expanded'),'false');
        }
        console.log('PASS '+label+' '+JSON.stringify(v));
      } catch(e) { failures.push(label+': '+e.message); console.error('FAIL '+label+' '+e.message); }
      try { await page.screenshot({path:'qa/screenshots/'+label.replace('/','-')+'.png',fullPage:true,timeout:15000,animations:'disabled'}); }catch(e){console.warn('Screenshot unavailable '+label+': '+e.message);}
      await page.close();
    }
    await context.close();
  }
  await browser.close();
  console.log('RESPONSIVE RESULT: '+(sizes.length*routes.length-failures.length)+'/'+(sizes.length*routes.length)+' passed');
  if(failures.length) {console.error(failures.join('\n'));process.exitCode=1;}
})().catch(e=>{console.error(e);process.exitCode=1;});
