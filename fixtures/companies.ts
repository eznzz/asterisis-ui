import type {Company,CompanyStatus} from '../pages/companies/types';
const names=['Northstar Marine','Horizon Fleet','Blue Harbor','Atlas Shipping','Cedar Logistics','Meridian Marine','Silver Coast','Orion Fleet','Pacific Bridge','Seabird Shipping','Amber Marine','Coral Fleet','Delta Harbor','Evergreen Logistics','Falcon Shipping','Glacier Marine','Harborline Fleet','Indigo Coast','Juniper Shipping','Keystone Marine','Lagoon Fleet','Mistral Shipping','Nova Harbor','Ocean Gate','Pine Logistics'];
const statuses:CompanyStatus[]=['active','draft','provisioning','active','suspended','disabled'];
export function companyFixtures():Company[]{return names.map((name,i)=>({id:i+1,name,code:name.toLowerCase().replaceAll(' ','-'),status:statuses[i%6],revision:i%5+1,seen:true}));}
