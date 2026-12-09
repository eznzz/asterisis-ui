import type {StatusRead,ProvisioningEvent,ProvisioningEvidence} from '../adapters/provisioning';
// Fictional display evidence only. No host endpoint, identifiers, or execution.
const at='2026-01-01T12:00:00Z';
function evidence(id:number,patch:Partial<ProvisioningEvidence>):StatusRead{
 return {kind:'ready',evidence:{request:'demo-request-'+id,database:'demo-db-'+id,state:'reserved',routeEnabled:false,confirmed:1,total:10,receipts:[],blocked:false,pending:false,requiresIndependentCheck:false,...patch}};
}
export function fixtureEvidence(id:number):StatusRead{
 if(id===9)return evidence(id,{state:'database_created',confirmed:2,requiresIndependentCheck:true});
 if(id===15)return evidence(id,{state:'migrations_applied',confirmed:5,pending:true,receipts:[{step:'Demo verification A',state:'verified',at},{step:'Demo verification B',state:'verified',at},{step:'Demo verification C',state:'pending',at}]});
 if(id===21)return evidence(id,{state:'failed',confirmed:1,blocked:true,receipts:[{step:'Demo verification A',state:'blocked',at}]});
 return {kind:'missing'};
}
export function fixtureEvents(id:number):readonly ProvisioningEvent[]{
 return [9,15,21].includes(id)?[{at,event:'Demo observation',outcome:id===21?'blocked':'recorded'}]:[];
}
