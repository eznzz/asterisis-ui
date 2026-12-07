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

for(const width of [320,375,390,430]){
 test('Companies mobile intrinsic grid and navigation glyph '+width,async({page},info)=>{
  await page.setViewportSize({width,height:844});await page.emulateMedia({reducedMotion:'reduce'});await page.goto('/preview/#companies');await page.evaluate(()=>document.fonts.ready);
  const grid=page.locator('#company-grid'),frame=grid.locator('..');
  await expect(grid).toBeVisible();
  const metrics=await grid.evaluate(el=>{const frame=el.parentElement;return {pageFits:document.documentElement.scrollWidth<=innerWidth,localOverflow:frame.scrollWidth>frame.clientWidth,frameWidth:frame.clientWidth,gridWidth:el.getBoundingClientRect().width,unbroken:[...el.querySelectorAll('th,td,.umds-badge')].every(node=>{const s=getComputedStyle(node);return s.whiteSpace==='nowrap'&&s.overflowWrap==='normal'&&s.wordBreak==='normal'}),badgeFits:[...el.querySelectorAll('.umds-badge')].every(node=>node.scrollWidth<=node.clientWidth+1&&node.getBoundingClientRect().width<=node.closest('td').getBoundingClientRect().width)}});
  expect(metrics.pageFits).toBeTruthy();expect(metrics.localOverflow).toBeTruthy();expect(metrics.gridWidth).toBeGreaterThan(metrics.frameWidth);expect(metrics.unbroken).toBeTruthy();expect(metrics.badgeFits).toBeTruthy();
  await frame.evaluate(el=>{el.scrollLeft=el.scrollWidth});expect(await frame.evaluate(el=>el.scrollLeft)).toBeGreaterThan(0);
  await page.getByRole('button',{name:'Выбрать Northstar Marine'}).click();await expect(page.locator('#company-detail')).toBeVisible();await page.keyboard.press('Escape');await expect(page.locator('#company-detail')).toBeHidden();
  await frame.evaluate(el=>{el.scrollLeft=0});await page.screenshot({path:info.outputPath('companies-grid-'+width+'.png')});
  await page.locator('#umdsMobileBurger').click();const glyph=page.locator('.sidebar a[href="#companies"] i');await expect(glyph).toBeVisible();
  const icon=await glyph.evaluate(async el=>{const s=getComputedStyle(el,'::before');const char=s.content.replace(/^["']|["']$/g,'');const loaded=await document.fonts.load('900 16px "Font Awesome 6 Free"',char);return {content:s.content,loaded:loaded.length>0&&loaded.every(f=>f.status==='loaded'),width:el.getBoundingClientRect().width}});
  expect(icon.content).not.toBe('none');expect(icon.content).not.toBe('normal');expect(icon.loaded).toBeTruthy();expect(icon.width).toBeGreaterThan(0);
  await page.screenshot({path:info.outputPath('companies-sidebar-'+width+'.png')});
 });
}

for(const width of [390,1440]){
 test('Company novelty is independent of draft status and survives list rendering '+width,async({page},info)=>{
  await page.setViewportSize({width,height:844});await page.emulateMedia({reducedMotion:'reduce'});await page.goto('/preview/#companies');
  const rows=page.locator('#company-rows tr');await expect(rows.locator('.umds-unseen-marker:visible')).toHaveCount(0);
  await page.locator('#company-new').click();await page.locator('#company-code').fill('novelty-demo');await page.locator('#company-name').fill('Novelty Demo');await page.locator('#company-save').click();
  await expect(page.locator('#company-create-sheet')).toBeHidden();
  const row=rows.filter({hasText:'novelty-demo'}),marker=row.locator('.umds-data-name > .umds-unseen-marker'),status=row.locator('.umds-badge');
  await expect(row).toHaveAttribute('data-umds-unseen','true');await expect(marker).toBeVisible();await expect(marker).toHaveAccessibleName('Новое');await expect(status).toHaveText('Черновик');await expect(status).toHaveAttribute('data-tone','muted');
  await page.locator('#company-filter').selectOption('active');await page.locator('#company-load').click();await expect(row).toHaveCount(0);
  await page.locator('#company-filter').selectOption('draft');await page.locator('#company-load').click();await expect(marker).toBeVisible();
  await page.screenshot({path:info.outputPath('company-unseen-'+width+'.png')});
  const opener=row.getByRole('button',{name:'Выбрать Novelty Demo'});await opener.click();await expect(page.locator('#company-detail')).toBeVisible();await expect(row).toHaveAttribute('data-umds-unseen','false');await expect(marker).toBeHidden();await page.keyboard.press('Escape');await expect(page.locator('#company-detail')).toBeHidden();await expect(opener).toBeFocused();
  await page.locator('#company-load').click();await expect(row).toHaveAttribute('data-umds-unseen','false');await expect(marker).toBeHidden();await expect(status).toHaveText('Черновик');await expect(status).toHaveAttribute('data-tone','muted');
 });
}
