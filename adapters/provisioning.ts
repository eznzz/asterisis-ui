import type {Company} from '../pages/companies/types';
export type ProvisioningEvidence={request:string;database:string;state:string;routeEnabled:boolean;confirmed:number;total:number;receipts:readonly {step:string;state:string;at:string}[];blocked:boolean;pending:boolean};
export type ProvisioningEvent={at:string;event:string;outcome:string};
export interface ProvisioningReader {
 list():Promise<readonly Company[]>;
 status(company:Company):Promise<ProvisioningEvidence|null>;
 events(company:Company):Promise<readonly ProvisioningEvent[]>;
}
export function createSyntheticProvisioningReader(snapshot:()=>readonly Company[]):ProvisioningReader{
 // Public fixture only; no execution methods or live evidence.
 return {async list(){return snapshot().filter(c=>c.status==='provisioning').slice(0,20)},async status(){return null},async events(){return []}};
}
