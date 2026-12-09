import {initPlatformSession} from './platform-session';
import {createRoot} from 'react-dom/client';
import {flushSync} from 'react-dom';
import {CompaniesPage} from '../pages/companies';
import {createSyntheticCompaniesAdapter} from '../adapters/syntheticCompanies';
import {createSyntheticProvisioningReader} from '../adapters/provisioning';
import {PlatformDashboard,type DashboardLanguage} from '../pages/platform/dashboard/PlatformDashboard';
import {ProvisioningPage} from '../pages/platform/provisioning/ProvisioningPage';
import type {PlatformSession} from '../adapters/platformAuth';
import type {Company} from '../pages/companies/types';
const mount=document.getElementById('companies-mount')!;
const root=createRoot(mount);
let adapter=createSyntheticCompaniesAdapter(),reader=createSyntheticProvisioningReader(()=>adapter.snapshot()),epoch=0;
const demo=new URLSearchParams(location.search).get('platform')==='demo';
const dashboardMount=document.getElementById('dashboard-mount')!,provisionMount=document.getElementById('provisioning-mount')!;
const dashboardRoot=demo?createRoot(dashboardMount):null,provisionRoot=demo?createRoot(provisionMount):null;
let session:PlatformSession|null=null,language:DashboardLanguage='ru',openCompanyId:number|undefined;
let loaded:readonly Company[]=adapter.snapshot().slice(0,20);
function languageControl(){return <div className="field umds-width-bounded"><label htmlFor="platform-language">{language==='ru'?'Язык':language==='el'?'Γλώσσα':'Language'}</label><select id="platform-language" className="umds-select" value={language} onChange={e=>{language=e.target.value as DashboardLanguage;renderSections()}}><option value="ru">Русский</option><option value="en">English</option><option value="el">Ελληνικά</option></select></div>}
function renderSections(){
 const dash=!!session?.capabilities.overview&&location.hash==='#dashboard',prov=!!session?.capabilities.provisioning&&location.hash==='#provisioning';
 dashboardRoot?.render(dash?<>{languageControl()}<PlatformDashboard demo language={language} loadedCompanies={loaded} onOpenCompanies={()=>{location.hash='#companies'}} onOpenProvisioning={session?.capabilities.provisioning?()=>{location.hash='#provisioning'}:undefined}/></>:null);
 provisionRoot?.render(prov?<>{languageControl()}<ProvisioningPage reader={reader} language={language} onOpenCompany={id=>{openCompanyId=id;location.hash='#companies'}}/></>:null);
}
function updateLoaded(records:readonly Company[]){loaded=records;renderSections()}
function route(){
 if(demo&&session&&location.hash==='#provisioning'&&!session.capabilities.provisioning){location.hash='#dashboard';return}
 if(demo&&session&&location.hash==='#dashboard'&&!session.capabilities.overview){location.hash='#companies';return}
 const active=location.hash==='#companies'&&(!demo||!!session);if(!active&&mount.querySelector('dialog[open]')){history.replaceState(null,'','#companies');return}
 const dashboardActive=demo&&!!session?.capabilities.overview&&location.hash==='#dashboard',provisionActive=demo&&!!session?.capabilities.provisioning&&location.hash==='#provisioning';
 dashboardMount.hidden=!dashboardActive;provisionMount.hidden=!provisionActive;mount.hidden=!active;
 const host=mount.closest('main')?.parentElement;host?.classList.toggle('aster-dashboard-route',dashboardActive);host?.classList.toggle('aster-provision-route',provisionActive);host?.classList.toggle('aster-company-route',active);
 renderSections();
 flushSync(()=>root.render(<CompaniesPage key={epoch} adapter={adapter} active={active} onLoadedCompanies={demo?updateLoaded:undefined} openCompanyId={openCompanyId} onCompanyOpened={()=>{openCompanyId=undefined}}/>));
}
window.addEventListener('hashchange',route);route();
initPlatformSession(value=>{session=value;if(!value){adapter=createSyntheticCompaniesAdapter();reader=createSyntheticProvisioningReader(()=>adapter.snapshot());loaded=adapter.snapshot().slice(0,20);epoch++;openCompanyId=undefined;language='ru'}route()});
