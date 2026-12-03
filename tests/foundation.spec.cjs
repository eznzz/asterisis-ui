const {test,expect}=require('@playwright/test');
for(const width of [320,390,768,1024,1280,1920,2560,3440,3840,5120,7680]){
 test('workspace geometry '+width,async({page})=>{
  await page.setViewportSize({width,height:900});
  await page.goto('/preview/');
  const actual=await page.locator('.aster-shell').boundingBox();
  expect(Math.abs(actual.width-Math.min(width,3072,Math.max(1920,width*.8)))).toBeLessThan(1);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
  const rows=await page.locator('.umds-row').evaluateAll(rows=>rows.map(r=>({width:r.clientWidth,tracks:getComputedStyle(r).gridTemplateColumns.split(' ').length})));
  expect(rows[1].tracks).toBe(rows[1].width<916?1:2);
  expect(rows[2].tracks).toBe(rows[2].width<916?1:rows[2].width<1382?2:3);
 });
}
test('theme, fonts and desktop navigation',async({page},info)=>{
 await page.setViewportSize({width:1440,height:900});
 const errors=[]; page.on('pageerror',e=>errors.push(e.message)); page.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
 await page.goto('/preview/');
 const light=await page.locator('body').evaluate(el=>getComputedStyle(el).backgroundColor);
 await page.locator('#theme-toggle').click();
 await expect(page.locator('body')).toHaveClass(/dark/);
 expect(await page.locator('body').evaluate(el=>getComputedStyle(el).backgroundColor)).not.toBe(light);
 expect(await page.evaluate(async()=>{const f=await document.fonts.load('16px Inter','Workspace');return f.some(x=>x.status==='loaded')})).toBeTruthy();
 await page.locator('#rail-toggle').click();
 await expect(page.locator('.aster-shell')).toHaveAttribute('data-collapsed','true');
 expect(Math.round((await page.locator('.aster-menu').boundingBox()).width)).toBe(56);
 await page.screenshot({path:info.outputPath('desktop-dark.png'),fullPage:true});
 expect(errors).toEqual([]);
});
test('mobile modal keyboard and focus',async({page},info)=>{
 await page.setViewportSize({width:390,height:844});
 await page.goto('/preview/');
 await page.locator('#menu-open').click();
 await expect(page.locator('#mobile-menu')).toBeVisible();
 await page.screenshot({path:info.outputPath('mobile-menu.png')});
 await page.keyboard.press('Escape');
 await expect(page.locator('#mobile-menu')).not.toBeVisible();
 await expect(page.locator('#menu-open')).toBeFocused();
});
