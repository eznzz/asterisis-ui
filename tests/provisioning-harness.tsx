import {createRoot} from 'react-dom/client';
import {ProvisioningPage} from '../pages/platform/provisioning/ProvisioningPage';
import type {Company} from '../pages/companies/types';
import type {ProvisioningReader,StatusRead,ProvisioningEvent} from '../adapters/provisioning';
type Call={kind:'list'|'status'|'events';id?:number};
type Plan={listError:boolean;empty:boolean;status:StatusRead|'error';events:readonly ProvisioningEvent[]|'error';delay:number};
const companies:Company[]=[{id:1,name:'Test Alpha',code:'test-alpha',status:'provisioning',revision:1,seen:true},{id:2,name:'Test Beta',code:'test-beta',status:'provisioning',revision:1,seen:true}];
const event={at:'2026-01-01T12:00:00Z',event:'Synthetic audit record',outcome:'recorded'};
const ready=(terminal=false):StatusRead=>({kind:'ready',evidence:{request:'test-request',database:'test-db',state:terminal?'ready':'reserved',routeEnabled:terminal,confirmed:terminal?10:1,total:10,receipts:[],blocked:false,pending:false,requiresIndependentCheck:false}});
const plan:Plan={listError:false,empty:false,status:ready(),events:[event],delay:0};
const calls:Call[]=[];
async function wait<T>(value:T|'error'):Promise<T>{if(plan.delay)await new Promise<void>(resolve=>setTimeout(resolve,plan.delay));if(value==='error')throw new Error('Synthetic read failure');return value as T}
const reader:ProvisioningReader={async list(){calls.push({kind:'list'});return wait(plan.listError?'error':plan.empty?[]:companies)},async status(company){calls.push({kind:'status',id:company.id});return wait(plan.status)},async events(company){calls.push({kind:'events',id:company.id});return wait(plan.events)}};
const root=createRoot(document.getElementById('test-root')!);
function mount(){root.render(<ProvisioningPage reader={reader} language="ru" onOpenCompany={()=>{}}/>)}
Object.assign(window,{monitorTest:{calls,plan,ready,mount,leave:()=>root.render(null)}});
mount();
