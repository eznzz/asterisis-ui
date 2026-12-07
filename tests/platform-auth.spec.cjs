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

for(const theme of ['light','dark']) test('Platform login button matches pinned UMDS catalog '+theme,async({page},info)=>{ 
 await page.setViewportSize({width:1440,height:900});await page.emulateMedia({reducedMotion:'reduce'});
 await page.goto('/preview/#overview');await page.locator('#userTrigger').click();await page.locator('#umdsThemeOpen').click();await page.locator('input[name=umds-theme-choice][value='+theme+']').check();
 await expect(page.locator('body')).toHaveClass(theme==='dark'?/\bdark\b/:/^(?!.*\bdark\b).*$/);
 await page.goto('/preview/?platform=demo#login');await page.mouse.move(0,0);await page.evaluate(()=>document.fonts.ready);
 const button=page.getByRole('button',{name:'Войти',exact:true});
 const props=['backgroundColor','color','borderTopColor','borderTopWidth','borderTopLeftRadius','minHeight','paddingLeft','paddingTop','fontFamily','fontSize','fontWeight','lineHeight'];
 const sample=l=>l.evaluate((el,props)=>Object.fromEntries(props.map(p=>[p,getComputedStyle(el)[p]])),props);
 const actual=await sample(button);expect(await button.evaluate(el=>getComputedStyle(el).display)).toMatch(/^(inline-)?flex$/);
 expect(await page.locator('#platform-login').evaluate(el=>el.getBoundingClientRect().width)).toBeLessThanOrEqual(400);
 await page.screenshot({path:info.outputPath('platform-login-'+theme+'.png')});
 await page.goto('/components/#buttons');await page.mouse.move(0,0);await page.evaluate(()=>document.fonts.ready);
 await expect(page.locator('body')).toHaveClass(theme==='dark'?/\bdark\b/:/^(?!.*\bdark\b).*$/);
 expect(actual).toEqual(await sample(page.locator('#buttons .button.primary:not(:disabled)').first()));
});

 test('Login split composition stacks on mobile and uses canonical theme controller',async({page},info)=>{
 await page.setViewportSize({width:1440,height:900});await page.goto('/preview/?platform=demo#login');
 const visual=page.locator('.aster-auth-visual'),main=page.locator('.aster-auth-main');
 await expect(visual).toBeVisible();await expect(main).toBeVisible();
 const desktop=await Promise.all([visual.boundingBox(),main.boundingBox()]);
 expect(desktop[0].x+desktop[0].width).toBeLessThanOrEqual(desktop[1].x+1);
 const toggle=page.locator('.aster-auth-toolbar button');const initial=await toggle.getAttribute('aria-pressed');
 await expect(toggle).toHaveText(initial==='true'?'Светлая тема':'Тёмная тема');await expect(toggle.locator('i,svg')).toHaveCount(0);
 await toggle.click();await expect(toggle).toHaveAttribute('aria-pressed',initial==='true'?'false':'true');
 await expect(toggle).toHaveText(initial==='true'?'Тёмная тема':'Светлая тема');await expect(toggle.locator('i,svg')).toHaveCount(0);
 await page.reload();await expect(toggle).toHaveAttribute('aria-pressed',initial==='true'?'false':'true');
 await page.screenshot({path:info.outputPath('split-desktop.png')});
 await page.setViewportSize({width:390,height:844});const mobile=await Promise.all([visual.boundingBox(),main.boundingBox()]);
 expect(mobile[0].y+mobile[0].height).toBeLessThanOrEqual(mobile[1].y+1);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
 await page.screenshot({path:info.outputPath('split-mobile.png'),fullPage:true});
 });
