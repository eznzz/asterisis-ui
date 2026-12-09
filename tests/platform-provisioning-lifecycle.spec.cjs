const {test,expect}=require('@playwright/test');
async function setup(page){
 await page.clock.install();await page.goto('/tests/provisioning-harness.html');
 await expect(page.locator('#provision-progress')).toHaveAttribute('value','1');
 await expect(page.getByText('Synthetic audit record',{exact:true})).toBeVisible();
}
const count=(page,kind)=>page.evaluate(kind=>window.monitorTest.calls.filter(c=>c.kind===kind).length,kind);
const statusRegion=page=>page.getByRole('region',{name:'Зафиксированное состояние C01',exact:true});
const auditRegion=page=>page.getByRole('region',{name:'Создание Tenant DB',exact:true});
const listRegion=page=>page.locator('#provisioning > .umds-row > section').first();
test('Monitor polls status at 7s and audit at 10s independently without fabricated progress',async({page})=>{
 await setup(page);await page.clock.runFor(7000);
 await expect.poll(()=>count(page,'status')).toBe(2);expect(await count(page,'events')).toBe(1);
 await page.clock.runFor(3000);await expect.poll(()=>count(page,'events')).toBe(2);expect(await count(page,'status')).toBe(2);
 await expect(page.locator('#provision-progress')).toHaveAttribute('value','1');
 await page.clock.runFor(4000);await expect.poll(()=>count(page,'status')).toBe(3);
});
test('Monitor stops status polling at terminal ready but continues audit; manual refresh works',async({page})=>{
 await setup(page);await page.evaluate(()=>{window.monitorTest.plan.status=window.monitorTest.ready(true)});
 await page.clock.runFor(7000);await expect(page.locator('#provision-progress')).toHaveAttribute('value','10');
 await page.clock.runFor(21000);expect(await count(page,'status')).toBe(2);expect(await count(page,'events')).toBeGreaterThanOrEqual(3);
 await statusRegion(page).getByRole('button',{name:'Обновить'}).click();await expect.poll(()=>count(page,'status')).toBe(3);
});
test('Monitor distinguishes unavailable, forbidden and missing; forbidden stops status loop',async({page})=>{
 await setup(page);await page.evaluate(()=>{window.monitorTest.plan.status={kind:'unavailable'}});
 await statusRegion(page).getByRole('button',{name:'Обновить'}).click();await expect(page.getByText('API состояния недоступен; история аудита остаётся доступной.',{exact:true})).toBeVisible();
 await page.evaluate(()=>{window.monitorTest.plan.status={kind:'forbidden'}});
 await page.clock.runFor(7000);await expect(statusRegion(page).getByRole('alert')).toHaveText('Не удалось прочитать состояние');
 const before=await count(page,'status');await page.clock.runFor(14000);expect(await count(page,'status')).toBe(before);
 await page.evaluate(()=>{window.monitorTest.plan.status={kind:'missing'}});
 await statusRegion(page).getByRole('button',{name:'Обновить'}).click();await expect(page.getByText('Для компании нет записи Provisioning в демонстрации.',{exact:true})).toBeVisible();
});
test('Read failures retain earlier audit records and recover independently',async({page})=>{
 await setup(page);await page.evaluate(()=>{window.monitorTest.plan.status='error';window.monitorTest.plan.events='error'});
 await page.clock.runFor(10000);await expect(statusRegion(page).getByRole('alert')).toHaveText('Не удалось прочитать состояние');
 await expect(auditRegion(page).getByRole('alert')).toHaveText('Не удалось прочитать журнал C01');await expect(page.getByText('Synthetic audit record',{exact:true})).toBeVisible();
 await page.evaluate(()=>{window.monitorTest.plan.status=window.monitorTest.ready();window.monitorTest.plan.events=[]});
 await auditRegion(page).getByRole('button',{name:'Обновить'}).click();await expect(page.getByText('В последних записях журнала нет событий C01.',{exact:true})).toBeVisible();
 await statusRegion(page).getByRole('button',{name:'Обновить'}).click();await expect(page.locator('#provision-progress')).toHaveAttribute('value','1');await expect(auditRegion(page).getByRole('alert')).toHaveCount(0);
});
test('List read error, empty result and recovery do not display stale company evidence',async({page})=>{
 await setup(page);await page.evaluate(()=>{window.monitorTest.plan.listError=true});
 await listRegion(page).getByRole('button',{name:'Обновить'}).click();await expect(listRegion(page).getByRole('alert')).toHaveText('Не удалось загрузить список');await expect(page.locator('#provision-progress')).toHaveCount(0);
 await page.evaluate(()=>{window.monitorTest.plan.listError=false;window.monitorTest.plan.empty=true});
 await listRegion(page).getByRole('button',{name:'Обновить'}).click();await expect(listRegion(page).getByText('Нет компаний на стадии Provisioning.',{exact:true})).toBeVisible();
 await page.evaluate(()=>{window.monitorTest.plan.empty=false});await listRegion(page).getByRole('button',{name:'Обновить'}).click();await expect(page.locator('#provision-progress')).toHaveAttribute('value','1');
});
test('Polling cancels on company change and unmount; delayed reads cannot update new selection',async({page})=>{
 await setup(page);await page.evaluate(()=>{window.monitorTest.plan.delay=15000;window.monitorTest.plan.status=window.monitorTest.ready(true)});
 await page.clock.runFor(7000);await expect.poll(()=>count(page,'status')).toBe(2);
 await page.evaluate(()=>{window.monitorTest.plan.delay=0;window.monitorTest.plan.status=window.monitorTest.ready()});
 await page.getByRole('button',{name:'Test Beta',exact:true}).click();await expect(page.locator('#provision-progress')).toHaveAttribute('value','1');
 await page.clock.runFor(16000);await expect(page.locator('#provision-progress')).toHaveAttribute('value','1');
 expect(await page.evaluate(()=>window.monitorTest.calls.filter(c=>c.kind==='status'&&c.id===1).length)).toBe(2);
 await page.evaluate(()=>window.monitorTest.leave());await expect(page.locator('#provisioning')).toHaveCount(0);
 const before=await page.evaluate(()=>window.monitorTest.calls.length);await page.clock.runFor(30000);expect(await page.evaluate(()=>window.monitorTest.calls.length)).toBe(before);
});
