const {test,expect}=require('@playwright/test');
async function login(page){await page.goto('/preview/?platform=demo#login');await page.getByLabel('Логин').fill('demo');await page.getByLabel('Пароль').fill('demo-only');await page.getByRole('button',{name:'Войти',exact:true}).click();await expect(page.locator('#dashboard')).toBeVisible()}
const metric=(page,id)=>page.locator('[data-dashboard-metric='+id+']');
test('Platform overview counts loaded records and follows directory pagination and filter',async({page})=>{
 await login(page);await expect(metric(page,'loaded')).toHaveText('20');await expect(metric(page,'provisioning')).toHaveText('3');await expect(metric(page,'active')).toHaveText('7');
 await expect(page.getByRole('button',{name:'Открыть Provisioning'})).toHaveCount(0);
 await page.getByRole('button',{name:'Открыть компании'}).click();await expect(page.locator('#companies')).toBeVisible();await page.locator('#company-next').click();await expect(page.locator('#company-count')).toContainText('25');
 await page.locator('.sidebar a[href="#dashboard"]').click();await expect(metric(page,'loaded')).toHaveText('25');await expect(metric(page,'active')).toHaveText('9');
 await page.getByRole('button',{name:'Открыть компании'}).click();await page.locator('#company-filter').selectOption('provisioning');await page.locator('#company-load').click();await page.locator('.sidebar a[href="#dashboard"]').click();
 await expect(metric(page,'loaded')).toHaveText('4');await expect(metric(page,'provisioning')).toHaveText('4');await expect(metric(page,'active')).toHaveText('0');
});
for(const width of [320,1440])test('Platform dashboard responsive '+width,async({page},info)=>{await page.setViewportSize({width,height:900});await login(page);await expect(page.locator('#dashboard-title')).toBeVisible();expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();await page.screenshot({path:info.outputPath('dashboard-'+width+'.png'),fullPage:true})});
