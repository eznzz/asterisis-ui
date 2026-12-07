const {test,expect}=require('@playwright/test');
for(const width of [320,390,768,1024,1280,1920,2560,3440,3840,5120,7680]){
 test('workspace geometry '+width,async({page})=>{
  await page.setViewportSize({width,height:900});await page.goto('/preview/');
  const box=await page.locator('.aster-shell').boundingBox();
  expect(Math.abs(box.width-Math.min(width,3072,Math.max(1920,width*.8)))).toBeLessThan(1);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
  const rows=await page.locator('.umds-row').evaluateAll(rows=>rows.map(r=>({width:r.clientWidth,tracks:getComputedStyle(r).gridTemplateColumns.split(' ').length})));
  expect(rows[1].tracks).toBe(rows[1].width<916?1:2);
  expect(rows[2].tracks).toBe(rows[2].width<916?1:rows[2].width<1382?2:3);
 });
}
test('theme, fonts and desktop navigation',async({page},info)=>{
 await page.setViewportSize({width:1440,height:900});await page.emulateMedia({colorScheme:'light',reducedMotion:'reduce'});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
 await page.goto('/preview/');await page.locator('#userTrigger').click();await page.locator('#umdsThemeOpen').click();
 await page.locator('input[name=umds-theme-choice][value=light]').check();
 const light=await page.locator('body').evaluate(el=>getComputedStyle(el).backgroundColor);
 await page.locator('input[name=umds-theme-choice][value=dark]').check();await expect(page.locator('body')).toHaveClass(/dark/);
 expect(await page.locator('body').evaluate(el=>getComputedStyle(el).backgroundColor)).not.toBe(light);
 expect(await page.evaluate(async()=>{const f=await document.fonts.load('16px Inter','Workspace Рабочее');return f.some(x=>x.status==='loaded')})).toBeTruthy();
 await page.keyboard.press('Escape');await page.keyboard.press('Escape');
 await page.locator('.umds-rail-toggle').click();await expect(page.locator('.aster-shell')).toHaveAttribute('data-rail-mode','collapsed');
 await expect.poll(async()=>Math.round((await page.locator('.sidebar').boundingBox()).width)).toBe(56);
 await page.screenshot({path:info.outputPath('desktop-dark.png'),fullPage:true});expect(errors).toEqual([]);
});
test('mobile drawer keyboard and focus',async({page},info)=>{
 await page.setViewportSize({width:390,height:844});await page.goto('/preview/');await page.locator('#umdsMobileBurger').click();
 await expect(page.locator('#sidebar')).toBeVisible();await page.screenshot({path:info.outputPath('mobile-menu.png')});
 await page.keyboard.press('Escape');await expect(page.locator('#umdsMobileBurger')).toHaveAttribute('aria-expanded','false');await expect(page.locator('#umdsMobileBurger')).toBeFocused();
});
test('appearance, wallpapers and persisted preferences',async({page},info)=>{
 await page.setViewportSize({width:1440,height:900});await page.goto('/preview/');await page.locator('#userTrigger').click();await page.locator('#umdsThemeOpen').click();
 await page.locator('input[name=umds-theme-choice][value=light]').check();
 const sheet=page.locator('.content > .umds-liquid-sheet');
 await expect(sheet).toHaveCount(1);await expect(sheet).toBeHidden();
 const glass=page.locator('#umdsGlass');
 await page.locator('label.umds-switch').filter({has:glass}).locator('.umds-track').click();
 await expect(glass).toBeChecked();
 await expect(page.locator('body')).toHaveAttribute('data-umds-appearance','liquid');
 await expect(sheet).toBeVisible();await expect(sheet).toHaveCSS('position','absolute');
 expect(await sheet.evaluate(el=>{const s=getComputedStyle(el),a=el.getBoundingClientRect(),b=el.parentElement.getBoundingClientRect();return s.backgroundColor!=='rgba(0, 0, 0, 0)'&&s.backgroundImage!=='none'&&Math.abs(a.width-b.width)<1&&Math.abs(a.height-b.height)<1})).toBeTruthy();
 await glass.focus();await expect(glass).toBeFocused();await page.keyboard.press('Space');
 await expect(glass).not.toBeChecked();await expect(page.locator('body')).toHaveAttribute('data-umds-appearance','solid');await expect(sheet).toBeHidden();
 await page.keyboard.press('Space');await expect(glass).toBeChecked();
 await expect(page.locator('body')).toHaveAttribute('data-umds-appearance','liquid');
 await page.locator('#umdsWallpaperNext').click();await expect(page.locator('body')).toHaveAttribute('data-umds-wallpaper','aurora');
 await page.locator('#umdsWallpaperNext').click();await expect(page.locator('body')).toHaveAttribute('data-umds-wallpaper','pietra');
 await page.locator('input[name=umds-type-choice][value=large]').check();
 await page.reload();await expect(page.locator('body')).toHaveAttribute('data-umds-appearance','liquid');await expect(page.locator('body')).toHaveAttribute('data-umds-wallpaper','pietra');await expect(page.locator('body')).toHaveAttribute('data-umds-typography','large');
 await expect(sheet).toBeVisible();await page.screenshot({path:info.outputPath('desktop-liquid.png'),fullPage:true});
});

test('notification popup, attention and seen independence',async({page},info)=>{
 await page.setViewportSize({width:1440,height:900});const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto('/preview/');
 const bell=page.locator('.umds-desktop-notifications'),panel=page.locator('#umdsNotificationPopup');
 await expect(bell).toBeVisible();await expect(bell).toHaveAccessibleName(/2/);await bell.click();await expect(panel).toBeVisible();
 await page.locator('#umdsPopupMore').click();await expect(page.locator('#umdsPopupActions')).toBeVisible();
 await page.keyboard.press('Escape');await expect(page.locator('#umdsPopupActions')).toBeHidden();await expect(panel).toBeVisible();
 await page.screenshot({path:info.outputPath('notification-desktop.png')});
 await page.keyboard.press('Escape');await expect(panel).toBeHidden();await expect(bell).toBeFocused();
 await bell.click();await page.locator('#umdsRecentEvents [data-open-event=demo-1]').click();await expect(panel).toBeHidden();
 await expect(page.locator('.aster-shell')).toHaveAttribute('data-umds-unread','2');await expect(page.locator('#demo-1')).toHaveAttribute('data-umds-unseen','false');
 await page.locator('[data-ack-event=demo-1]').click();await expect(page.locator('.aster-shell')).toHaveAttribute('data-umds-unread','1');
 await bell.click();await page.locator('#umdsPopupMore').click();await page.locator('#umdsSeenAll').click();
 await expect(page.locator('.aster-shell')).toHaveAttribute('data-umds-unread','1');await expect(page.locator('.sidebar [data-count-kind=activity]:visible')).toHaveCount(0);
 await page.locator('#umdsAllNotifications').click();await expect(panel).toBeHidden();await page.locator('#umdsEventModule').selectOption('layout');await expect(page.locator('#umdsAttentionEvents [data-umds-event]')).toHaveCount(1);expect(errors).toEqual([]);
});
test('mobile notification popup and drawer coordination',async({page},info)=>{
 await page.setViewportSize({width:390,height:844});await page.goto('/preview/');const bell=page.locator('.umds-mobile-notifications'),panel=page.locator('#umdsNotificationPopup');
 await expect(bell).toBeVisible();await page.locator('#umdsMobileBurger').click();await bell.click();await expect(page.locator('#umdsMobileBurger')).toHaveAttribute('aria-expanded','false');await expect(panel).toBeVisible();
 const box=await panel.boundingBox();expect(box.x).toBeGreaterThanOrEqual(0);expect(box.x+box.width).toBeLessThanOrEqual(391);await page.screenshot({path:info.outputPath('notification-mobile.png')});
 await page.keyboard.press('Escape');await expect(panel).toBeHidden();await expect(bell).toBeFocused();
});

for(const width of [320,375,390,430]){
 test('mobile source event action fits without word breaks '+width,async({page},info)=>{
  await page.setViewportSize({width,height:844});await page.goto('/preview/');
  for(const button of await page.locator('.aster-event-grid [data-ack-event]').all()){
   await expect(button).toBeVisible();await expect(button).toHaveCSS('white-space','nowrap');
   const metrics=await button.evaluate(el=>{const r=document.createRange();r.selectNodeContents(el);const b=el.getBoundingClientRect(),t=r.getBoundingClientRect(),c=el.closest('td').getBoundingClientRect();return {lines:r.getClientRects().length, fits:t.width<=el.clientWidth&&b.right<=c.right+1&&b.left>=c.left-1,height:b.height}});
   expect(metrics.lines).toBe(1);expect(metrics.fits).toBeTruthy();expect(metrics.height).toBeGreaterThanOrEqual(40);
  }
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
  await page.locator('[data-ack-event=demo-1]').click();await expect(page.locator('.aster-shell')).toHaveAttribute('data-umds-unread','1');
  if(width===390)await page.screenshot({path:info.outputPath('mobile-event-action.png')});
 });
}

test('React workspace composition keeps stable shell and navigation across routes',async({page})=>{
 await page.goto('/preview/');const shell=page.locator('.aster-shell');await expect(shell).toHaveAttribute('data-aster-workspace','react');
 await expect(shell.locator(':scope > .sidebar')).toHaveCount(1);await expect(shell.locator(':scope > .main > main.content')).toHaveCount(1);await expect(shell.locator(':scope > .main > footer')).toHaveCount(1);
 await expect(shell.locator('.sidebar__nav a')).toHaveCount(3);await expect(shell.locator('.sidebar__nav [aria-disabled=true]')).toHaveCount(1);
 await page.evaluate(()=>{window.__originalSidebar=document.querySelector('.sidebar');window.__originalFooter=document.querySelector('.umds-compact-footer')});
 await shell.locator('.sidebar a[href="#companies"]').click();await expect(shell.locator('.sidebar a[href="#companies"]')).toHaveAttribute('aria-current','page');await expect(page.locator('#companies')).toBeVisible();
 await shell.locator('.sidebar a[href="#overview"]').click();await expect(page.locator('#overview')).toBeVisible();
 expect(await page.evaluate(()=>window.__originalSidebar===document.querySelector('.sidebar')&&window.__originalFooter===document.querySelector('.umds-compact-footer'))).toBeTruthy();
 await page.locator('#userTrigger').click();await expect(page.locator('#umdsThemeOpen')).toBeVisible();
});
