import type {Company} from '../pages/companies/types';
import {fixtureEvidence,fixtureEvents} from '../fixtures/provisioning';
export type ProvisioningEvidence={request:string;database:string;state:string;routeEnabled:boolean;confirmed:number;total:10;receipts:readonly {step:string;state:string;at:string}[];blocked:boolean;pending:boolean;requiresIndependentCheck:boolean};
export type ProvisioningEvent={at:string;event:string;outcome:string};
export type StatusRead={kind:'ready';evidence:ProvisioningEvidence}|{kind:'missing'|'unavailable'|'forbidden'};
export interface ProvisioningReader {
 list():Promise<readonly Company[]>;
 status(company:Company):Promise<StatusRead>;
 events(company:Company):Promise<readonly ProvisioningEvent[]>;
}
export function createSyntheticProvisioningReader(snapshot:()=>readonly Company[]):ProvisioningReader{
 return {async list(){return snapshot().filter(c=>c.status==='provisioning').slice(0,20)},async status(company){return fixtureEvidence(company.id)},async events(company){return fixtureEvents(company.id)}};
}
