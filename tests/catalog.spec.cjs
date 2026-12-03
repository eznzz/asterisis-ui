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
 await page.locator('label.umds-switch .umds-track').click();await expect(page.locator('body')).toHaveAttribute('data-umds-appearance','liquid');
 await page.goto('/components/');await expect(page.locator('body')).toHaveClass(/dark/);await expect(page.locator('.page > .umds-liquid-sheet')).toBeVisible();
 await page.setViewportSize({width:390,height:844});await page.locator('#umdsMobileBurger').click();await expect(page.locator('#sidebar')).toBeVisible();await page.keyboard.press('Escape');await expect(page.locator('#umdsMobileBurger')).toBeFocused();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
 await page.screenshot({path:info.outputPath('catalog-mobile-liquid.png')});
});
