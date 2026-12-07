const {test,expect}=require('@playwright/test');
test('Platform demo authentication protects its workspace, rejects invalid input and signs out',async({page})=>{
 await page.goto('/preview/?platform=demo#companies');
 await expect(page.locator('#platform-login-title')).toBeVisible();
 await expect(page.locator('.aster-shell')).toBeHidden();
 await page.getByLabel('Логин').fill('demo');await page.getByLabel('Пароль').fill('wrong');
 await page.getByRole('button',{name:'Войти',exact:true}).click();
 await expect(page.getByRole('alert')).toContainText('Неверные');
 await page.getByLabel('Пароль').fill('demo-only');await page.getByRole('button',{name:'Войти',exact:true}).click();
 await expect(page.locator('.aster-shell')).toBeVisible();await expect(page.locator('#platform-auth-mount')).toBeHidden();
 await page.locator('.sidebar a[href="#companies"]').click();await expect(page.locator('#companies')).toBeVisible();
 await page.locator('#userTrigger').click();await page.locator('#platform-demo-logout').click();
 await expect(page.locator('#platform-login-title')).toBeVisible();await expect(page.locator('.aster-shell')).toBeHidden();
});
test('Platform demo login fits a narrow mobile viewport',async({page})=>{
 await page.setViewportSize({width:320,height:700});await page.goto('/preview/?platform=demo#login');
 await expect(page.getByLabel('Пароль')).toBeVisible();expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
});
