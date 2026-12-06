const {test,expect}=require('@playwright/test');
test('companies pilot: explicit filter, pagination, selection and synthetic draft',async({page},info)=>{
 await page.goto('/preview/#companies');await expect(page.locator('#companies')).toBeVisible();
 await expect(page.locator('#company-rows tr')).toHaveCount(20);
 await page.locator('#company-next').click();await expect(page.locator('#company-rows tr')).toHaveCount(25);
 await page.locator('#company-filter').selectOption('draft');await expect(page.locator('#company-rows tr')).toHaveCount(25);
 await page.locator('#company-load').click();await expect(page.locator('#company-rows tr')).toHaveCount(4);
 await page.getByRole('button',{name:'Выбрать Horizon Fleet'}).click();await expect(page.locator('#company-selected-name')).toHaveText('Horizon Fleet');
 await expect(page.locator('#company-detail')).toBeVisible();await page.keyboard.press('Escape');await expect(page.locator('#company-detail')).toBeHidden();await page.locator('#company-new').click();await expect(page.locator('#company-create-sheet')).toBeVisible();await page.locator('#company-code').fill('bad code');await page.locator('#company-name').fill('Synthetic Example');await page.getByRole('button',{name:'Создать черновик'}).click();await expect(page.locator('#company-code')).toHaveAttribute('aria-invalid','true');
 await page.locator('#company-code').fill('synthetic-example');await page.getByRole('button',{name:'Создать черновик'}).click();await expect(page.locator('#company-create-sheet')).toBeHidden();await expect(page.locator('#company-rows tr').first()).toContainText('Synthetic Example');
 await page.screenshot({path:info.outputPath('companies-desktop.png'),fullPage:true});
});
test('companies pilot mobile and foundation navigation',async({page},info)=>{
 await page.setViewportSize({width:390,height:844});await page.goto('/preview/#companies');
 await expect(page.locator('#companies')).toBeVisible();expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
 await page.locator('#company-new').click();await expect(page.locator('#company-create-title')).toBeFocused();await page.locator('#company-code').fill('test-draft');await page.keyboard.press('Escape');await expect(page.locator('#company-discard')).toBeVisible();await page.locator('#company-keep').click();await expect(page.locator('#company-code')).toBeFocused();await page.locator('#company-cancel').click();await page.locator('#company-discard-yes').click();await expect(page.locator('#company-create-sheet')).toBeHidden();await expect(page.locator('#company-new')).toBeFocused();
 await page.screenshot({path:info.outputPath('companies-mobile.png'),fullPage:true});
 await page.goto('/preview/#overview');await expect(page.locator('#companies')).toBeHidden();await expect(page.locator('#overview')).toBeVisible();
});


test('Companies buttons match canonical UMDS catalog computed styles',async({page},info)=>{
 await page.setViewportSize({width:1440,height:900});await page.emulateMedia({reducedMotion:'reduce'});
 const props=['backgroundColor','color','borderTopColor','borderTopWidth','borderTopLeftRadius','minHeight','paddingLeft','paddingTop','fontFamily','fontSize','fontWeight','lineHeight'];
 const sample=locator=>locator.evaluate((el,props)=>Object.fromEntries(props.map(p=>[p,getComputedStyle(el)[p]])),props);
 for(const theme of ['light','dark']){
  await page.goto('/preview/#companies');await page.locator('#userTrigger').click();await page.locator('#umdsThemeOpen').click();
  await page.locator('input[name=umds-theme-choice][value='+theme+']').check();
  await expect(page.locator('body')).toHaveClass(theme==='dark'?/\bdark\b/:/^(?!.*\bdark\b).*$/);await page.keyboard.press('Escape');await page.keyboard.press('Escape');await page.mouse.move(0,0);await page.evaluate(()=>document.fonts.ready);await expect.poll(()=>page.locator('#company-new').evaluate(el=>{const s=getComputedStyle(el);const probe=document.createElement('span');probe.style.color='var(--umds-color-primary)';el.append(probe);const expected=getComputedStyle(probe).color;probe.remove();return s.backgroundColor===expected})).toBe(true);
  const primary=await sample(page.locator('#company-new')),secondary=await sample(page.locator('#company-load'));
  expect(await page.locator('#company-new').evaluate(el=>getComputedStyle(el).display)).toMatch(/^(inline-)?flex$/);expect(primary.backgroundColor).not.toBe('rgba(0, 0, 0, 0)');
  await page.screenshot({path:info.outputPath('companies-buttons-'+theme+'.png')});await page.locator('#company-new').click();await expect(page.locator('#company-create-sheet')).toBeVisible();await page.screenshot({path:info.outputPath('company-sheet-'+theme+'.png')});await page.keyboard.press('Escape');await expect(page.locator('#company-create-sheet')).toBeHidden();
  await page.goto('/components/#buttons');await page.mouse.move(0,0);await page.evaluate(()=>document.fonts.ready);await expect(page.locator('body')).toHaveClass(theme==='dark'?/\bdark\b/:/^(?!.*\bdark\b).*$/);
  expect(primary).toEqual(await sample(page.locator('#buttons .button.primary:not(:disabled)').first()));
  expect(secondary).toEqual(await sample(page.locator('#buttons .button.secondary:not(:disabled)').first()));
 }
});
