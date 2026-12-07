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

for(const theme of ['light','dark'])test('Platform Dashboard Overview Cards match pinned UMDS '+theme,async({page},info)=>{
 await page.setViewportSize({width:1440,height:900});await page.emulateMedia({colorScheme:theme,reducedMotion:'reduce'});
 await page.goto('/preview/#overview');await page.locator('#userTrigger').click();await page.locator('#umdsThemeOpen').click();await page.locator('input[name=umds-theme-choice][value='+theme+']').check();
 await expect(page.locator('body')).toHaveClass(theme==='dark'?/\bdark\b/:/^(?!.*\bdark\b).*$/);
 await login(page);await page.evaluate(()=>document.fonts.ready);
 const cards=page.locator('#dashboard .umds-overview-grid[data-chart-variant=summary] > article.umds-overview-card');
 await expect(cards).toHaveCount(3);await expect(page.locator('#dashboard .umds-chart,#dashboard svg')).toHaveCount(0);
 const cardProps=['backgroundColor','color','borderTopWidth','borderTopLeftRadius','paddingTop','paddingLeft','rowGap','fontFamily','fontSize','fontWeight','lineHeight'];
 const typeProps=['fontFamily','fontSize','fontWeight','lineHeight','letterSpacing','fontVariantNumeric','color'];
 const sample=(locator,props)=>locator.evaluate((el,props)=>Object.fromEntries(props.map(p=>[p,getComputedStyle(el)[p]])),props);
 const read=async card=>({card:await sample(card,cardProps),label:await sample(card.locator('.umds-overview-label'),typeProps),value:await sample(card.locator('.umds-overview-value'),typeProps)});
 const actual=await read(cards.first());
 await page.screenshot({path:info.outputPath('dashboard-overview-'+theme+'.png'),fullPage:true});
 await page.goto('/components/#charts');await page.evaluate(()=>document.fonts.ready);
 await expect(page.locator('body')).toHaveClass(theme==='dark'?/\bdark\b/:/^(?!.*\bdark\b).*$/);
 const canonical=page.locator('#charts .umds-overview-grid[data-chart-variant=summary] > article.umds-overview-card').first();
 expect(actual).toEqual(await read(canonical));
});

test('Platform Dashboard retains reference information and no added analytics',async({page})=>{
 await login(page);
 const dashboard=page.locator('#dashboard');
 await expect(dashboard.getByRole('heading',{name:'Обзор платформы'})).toBeVisible();
 await expect(dashboard.locator('.umds-compact-description')).toHaveText('Управление Central и состояние доступных рабочих областей');
 await expect(dashboard.locator('.umds-overview-label')).toHaveText(['Загружено компаний','Компаний в Provisioning','Активных среди загруженных']);
 await expect(dashboard.getByText('Показатели рассчитаны по загруженным в браузере компаниям, а не по всей платформе.',{exact:true})).toBeVisible();
 await expect(dashboard.getByRole('heading',{name:'Безопасность'})).toBeVisible();
 await expect(dashboard.getByText('Подтверждение Reviewer и полномочия Platform Owner разделены.',{exact:true})).toBeVisible();
 await expect(dashboard.getByRole('heading',{name:'Системные настройки'})).toBeVisible();
 await expect(dashboard.getByText('Почта, диагностика и логи владельца находятся в отдельных разделах.',{exact:true})).toBeVisible();
 await expect(dashboard.getByRole('button',{name:'Открыть компании'})).toBeVisible();
 await expect(dashboard.getByRole('button',{name:'Открыть Provisioning'})).toHaveCount(0);
 await expect(dashboard.locator('.umds-chart,svg')).toHaveCount(0);
});
