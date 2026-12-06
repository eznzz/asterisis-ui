const {test,expect}=require('@playwright/test');
test('companies pilot: explicit filter, pagination, selection and synthetic draft',async({page},info)=>{
 await page.goto('/preview/#companies');await expect(page.locator('#companies')).toBeVisible();
 await expect(page.locator('#company-rows tr')).toHaveCount(20);
 await page.locator('#company-next').click();await expect(page.locator('#company-rows tr')).toHaveCount(25);
 await page.locator('#company-filter').selectOption('draft');await expect(page.locator('#company-rows tr')).toHaveCount(25);
 await page.locator('#company-load').click();await expect(page.locator('#company-rows tr')).toHaveCount(4);
 await page.getByRole('button',{name:'Выбрать Horizon Fleet'}).click();await expect(page.locator('#company-selected-name')).toHaveText('Horizon Fleet');
 await page.locator('#company-new').click();await page.locator('#company-code').fill('bad code');await page.locator('#company-name').fill('Synthetic Example');await page.getByRole('button',{name:'Создать черновик'}).click();await expect(page.locator('#company-message')).toHaveAttribute('data-error','true');
 await page.locator('#company-code').fill('synthetic-example');await page.getByRole('button',{name:'Создать черновик'}).click();await expect(page.locator('#company-rows tr').first()).toContainText('Synthetic Example');
 await page.screenshot({path:info.outputPath('companies-desktop.png'),fullPage:true});
});
test('companies pilot mobile and foundation navigation',async({page},info)=>{
 await page.setViewportSize({width:390,height:844});await page.goto('/preview/#companies');
 await expect(page.locator('#companies')).toBeVisible();expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
 await page.locator('#company-new').click();await expect(page.locator('#company-code')).toBeFocused();await page.locator('#company-cancel').click();await expect(page.locator('#company-new')).toBeFocused();
 await page.screenshot({path:info.outputPath('companies-mobile.png'),fullPage:true});
 await page.goto('/preview/#overview');await expect(page.locator('#companies')).toBeHidden();await expect(page.locator('#overview')).toBeVisible();
});
