const {test,expect}=require('@playwright/test');
const registry=require('../theme/components/registry.json');
test('canonical catalog inventory and local assets',async({page},info)=>{
 await page.setViewportSize({width:1440,height:900});const errors=[];
 page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
 await page.goto('/preview/');await page.getByRole('link',{name:'Компоненты',exact:true}).click();
 await expect(page).toHaveURL(/\/components\/$/);
 for(const item of registry.sections)await expect(page.locator('section#'+item.id)).toHaveCount(1);
 await expect(page.locator('.sidebar__nav a')).toHaveCount(registry.sections.length);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
 await page.locator('#tab-route').click();await expect(page.locator('#panel-route')).toBeVisible();
 await page.locator('#open-demo-modal').click();await expect(page.locator('#demo-modal')).toBeVisible();await page.keyboard.press('Escape');await expect(page.locator('#demo-modal')).toBeHidden();
 await page.locator('#side-sheet-demo-open').click();await expect(page.locator('#side-sheet-demo')).toBeVisible();await page.keyboard.press('Escape');await expect(page.locator('#side-sheet-demo')).toBeHidden();
 await page.locator('.sidebar__nav a[href="#buttons"]').click();await page.screenshot({path:info.outputPath('catalog-desktop.png')});
 expect(errors).toEqual([]);
});
test('catalog shares appearance preferences and mobile shell',async({page},info)=>{
 await page.setViewportSize({width:1440,height:900});await page.goto('/preview/');
 await page.locator('#userTrigger').click();await page.locator('#umdsThemeOpen').click();await page.locator('input[name=umds-theme-choice][value=dark]').check();
 await page.locator('label.umds-switch:has(#umdsGlass) .umds-track').click();await expect(page.locator('body')).toHaveAttribute('data-umds-appearance','liquid');
 await page.goto('/components/');await expect(page.locator('body')).toHaveClass(/dark/);await expect(page.locator('.page > .umds-liquid-sheet')).toBeVisible();
 await page.setViewportSize({width:390,height:844});await page.locator('#umdsMobileBurger').click();await expect(page.locator('#sidebar')).toBeVisible();await page.keyboard.press('Escape');await expect(page.locator('#umdsMobileBurger')).toBeFocused();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
 await page.screenshot({path:info.outputPath('catalog-mobile-liquid.png')});
});

test('Dashboard icon spacing and Liquid notification outline',async({page},info)=>{
 await page.setViewportSize({width:1440,height:900});await page.goto('/components/');
 const link=page.locator('.umds-catalog-dashboard-link');
 await expect(link).toHaveCSS('column-gap','8px');
 const icon=await link.locator('i').boundingBox(),label=await link.locator('span').boundingBox();
 expect(label.x-(icon.x+icon.width)).toBeGreaterThanOrEqual(7);
 await page.locator('#userTrigger').click();await page.locator('#umdsThemeOpen').click();
 await page.locator('input[name=umds-theme-choice][value=light]').check();
 await page.locator('label.umds-switch:has(#umdsGlass) .umds-track').click();
 await expect(page.locator('body')).toHaveAttribute('data-umds-appearance','liquid');
 await page.keyboard.press('Escape');await page.keyboard.press('Escape');
 await page.locator('#notification-demo .umds-notification-trigger').click();
 await expect(page.locator('#notification-panel')).toBeVisible();
 await expect(page.locator('#notification-panel')).toHaveCSS('border-top-width','0px');
 await expect(page.locator('#notification-panel')).toHaveCSS('border-right-width','0px');
 await page.goto('/preview/');await page.locator('.umds-desktop-notifications').click();
 await expect(page.locator('#umdsNotificationPopup')).toBeVisible();
 await expect(page.locator('#umdsNotificationPopup')).toHaveCSS('border-top-width','0px');
 await expect(page.locator('#notifications')).toHaveCSS('border-top-width','0px');
 await page.screenshot({path:info.outputPath('notification-liquid-borderless.png')});
 await page.keyboard.press('Escape');await page.locator('#userTrigger').click();await page.locator('#umdsThemeOpen').click();
 await page.locator('label.umds-switch:has(#umdsGlass) .umds-track').click();await expect(page.locator('body')).toHaveAttribute('data-umds-appearance','solid');
 await page.keyboard.press('Escape');await page.keyboard.press('Escape');await page.locator('.umds-desktop-notifications').click();
 await expect(page.locator('#umdsNotificationPopup')).toHaveCSS('border-top-width','1px');
});

for(const theme of ['light','dark']){
 test('Liquid notification decorative outlines '+theme,async({page},info)=>{
  await page.setViewportSize({width:1440,height:900});await page.goto('/preview/');
  await page.locator('#userTrigger').click();await page.locator('#umdsThemeOpen').click();
  await page.locator('input[name=umds-theme-choice][value='+theme+']').check();
  await page.locator('label.umds-switch:has(#umdsGlass) .umds-track').click();
  await expect(page.locator('body')).toHaveAttribute('data-liquid-capable','true');
  await expect(page.locator('body')).toHaveAttribute('data-umds-appearance','liquid');
  await page.keyboard.press('Escape');await page.keyboard.press('Escape');
  async function noRim(locator){
   await expect(locator).toBeVisible();
   const style=await locator.evaluate(el=>{const s=getComputedStyle(el);return {border:['Top','Right','Bottom','Left'].map(side=>({width:parseFloat(s['border'+side+'Width']),color:s['border'+side+'Color']})),shadow:s.boxShadow}});
   expect(style.border.every(b=>b.width===0||b.color==='rgba(0, 0, 0, 0)'||b.color==='transparent')).toBeTruthy();
   expect(style.shadow).not.toContain('inset');
  }
  const desktop=page.locator('.umds-desktop-notifications');await noRim(desktop);await desktop.click();await noRim(page.locator('#umdsNotificationPopup'));
  await page.locator('#umdsPopupMore').click();await noRim(page.locator('#umdsPopupActions'));
  await page.screenshot({path:info.outputPath('notification-liquid-'+theme+'.png')});
  await page.goto('/components/');const catalog=page.locator('#notification-demo .umds-notification-trigger');await noRim(page.locator('#notification-center'));await noRim(page.locator('#notification-center > .panel'));await noRim(catalog);await catalog.click();await noRim(page.locator('#notification-panel'));
  await page.locator('#notification-panel [data-notification-more]').click();await noRim(page.locator('#notification-actions'));
  await page.goto('/preview/');await page.setViewportSize({width:390,height:844});const mobile=page.locator('.umds-mobile-notifications');await noRim(mobile);await mobile.click();await noRim(page.locator('#umdsNotificationPopup'));await page.locator('#umdsPopupMore').click();await noRim(page.locator('#umdsPopupActions'));
  await page.screenshot({path:info.outputPath('notification-mobile-liquid-'+theme+'.png')});
 });
}

for(const width of [390,1440]){
 test('Liquid bell press feedback '+width,async({page},info)=>{
  await page.setViewportSize({width:1440,height:900});await page.emulateMedia({reducedMotion:'no-preference'});await page.goto('/preview/');
  await page.locator('#userTrigger').click();await page.locator('#umdsThemeOpen').click();
  await page.locator('label.umds-switch:has(#umdsGlass) .umds-track').click();await expect(page.locator('body')).toHaveAttribute('data-umds-appearance','liquid');
  await page.keyboard.press('Escape');await page.keyboard.press('Escape');await page.setViewportSize({width,height:900});
  const bell=page.locator(width<768?'.umds-mobile-notifications':'.umds-desktop-notifications');
  const box=await bell.boundingBox();await page.mouse.move(box.x+box.width/2,box.y+box.height/2);
  const bg=await bell.evaluate(el=>getComputedStyle(el).backgroundColor);
  await page.mouse.down();
  try{
   await expect.poll(()=>bell.evaluate(el=>new DOMMatrix(getComputedStyle(el).transform).a)).toBeLessThan(.99);
   await expect.poll(()=>bell.evaluate(el=>getComputedStyle(el).backgroundColor)).not.toBe(bg);
   await expect.poll(()=>bell.evaluate(el=>getComputedStyle(el).boxShadow)).toBe('none');
  }finally{await page.mouse.up()}
  await expect(bell).toHaveAttribute('aria-expanded','true');await expect(page.locator('#umdsNotificationPopup')).toBeVisible();
  await page.keyboard.press('Escape');await expect(bell).toHaveAttribute('aria-expanded','false');
  await page.emulateMedia({reducedMotion:'reduce'});await page.mouse.down();
  try{await expect(bell).toHaveCSS('transform','none')}finally{await page.mouse.up()}
 });
}
