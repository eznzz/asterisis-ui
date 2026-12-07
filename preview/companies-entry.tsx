import {initPlatformSession} from './platform-session';
import {createRoot} from 'react-dom/client';
import {flushSync} from 'react-dom';
import {CompaniesPage} from '../pages/companies';
import {createSyntheticCompaniesAdapter} from '../adapters/syntheticCompanies';
import {PlatformDashboard} from '../pages/platform/dashboard/PlatformDashboard';
import type {Company} from '../pages/companies/types';
const mount=document.getElementById('companies-mount')!;
const root=createRoot(mount),adapter=createSyntheticCompaniesAdapter();
const demo=new URLSearchParams(location.search).get('platform')==='demo';
const dashboardMount=document.getElementById('dashboard-mount')!;
const dashboardRoot=demo?createRoot(dashboardMount):null;
let loaded:readonly Company[]=adapter.snapshot().slice(0,20);
function renderDashboard(){dashboardRoot?.render(<PlatformDashboard language="ru" loadedCompanies={loaded} onOpenCompanies={()=>{location.hash='#companies'}}/>)}
function updateLoaded(records:readonly Company[]){loaded=records;renderDashboard()}
function route(){const active=location.hash==='#companies';if(!active&&mount.querySelector('dialog[open]')){history.replaceState(null,'','#companies');return}
 const dashboardActive=demo&&location.hash==='#dashboard';dashboardMount.hidden=!dashboardActive;mount.closest('main')?.parentElement?.classList.toggle('aster-dashboard-route',dashboardActive);renderDashboard();
 mount.hidden=!active;mount.closest('main')?.parentElement?.classList.toggle('aster-company-route',active);
 flushSync(()=>root.render(<CompaniesPage adapter={adapter} active={active} onLoadedCompanies={demo?updateLoaded:undefined}/>));
}
window.addEventListener('hashchange',route);route();

initPlatformSession();
