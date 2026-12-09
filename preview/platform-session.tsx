import {createRoot} from 'react-dom/client';
import {flushSync} from 'react-dom';
import {PlatformLoginPage} from '../pages/platform/auth/PlatformLoginPage';
import {createSyntheticPlatformAuth} from '../adapters/syntheticPlatformAuth';
import type {PlatformSession} from '../adapters/platformAuth';
// Opt-in demo journey. Existing foundation preview remains available independently.
export function initPlatformSession(onSession:(value:PlatformSession|null)=>void){
 if(new URLSearchParams(location.search).get('platform')!=='demo')return;
 const shell=document.querySelector<HTMLElement>('.aster-shell')!,mount=document.getElementById('platform-auth-mount')!,logout=document.getElementById('platform-demo-logout') as HTMLButtonElement;
 const root=createRoot(mount),adapter=createSyntheticPlatformAuth();let session:PlatformSession|null=null;
 function route(){
  shell.hidden=!session;mount.hidden=!!session;
  if(!session){if(location.hash!=='#login')history.replaceState(null,'','#login');flushSync(()=>root.render(<PlatformLoginPage adapter={adapter} onAuthenticated={value=>{session=value;onSession(value);location.hash='#dashboard';route()}}/>))}
  else{root.render(null);if(location.hash==='#login')location.hash='#dashboard'}
 }
 logout.disabled=false;logout.removeAttribute('aria-disabled');
 logout.addEventListener('click',async()=>{await adapter.signOut();session=null;onSession(null);location.hash='#login';route()});
 window.addEventListener('hashchange',route);route();
}
