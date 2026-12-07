import {initPlatformSession} from './platform-session';
import {createRoot} from 'react-dom/client';
import {flushSync} from 'react-dom';
import {CompaniesPage} from '../pages/companies';
import {createSyntheticCompaniesAdapter} from '../adapters/syntheticCompanies';
const mount=document.getElementById('companies-mount')!;
const root=createRoot(mount),adapter=createSyntheticCompaniesAdapter();
function route(){const active=location.hash==='#companies';if(!active&&mount.querySelector('dialog[open]')){history.replaceState(null,'','#companies');return}
 mount.hidden=!active;mount.closest('main')?.parentElement?.classList.toggle('aster-company-route',active);
 flushSync(()=>root.render(<CompaniesPage adapter={adapter} active={active}/>));
}
window.addEventListener('hashchange',route);route();

initPlatformSession();
