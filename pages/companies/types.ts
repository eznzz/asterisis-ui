export type CompanyStatus = 'draft'|'provisioning'|'active'|'suspended'|'disabled';
export type Filter = CompanyStatus|'all';
export interface Company { id:number; name:string; code:string; status:CompanyStatus; revision:number; seen:boolean }
export interface Draft {code:string;name:string}
export type DraftResult = {ok:true;company:Company}|{ok:false;field:'code'|'name';message:string};
export interface CompaniesAdapter {
 snapshot(): readonly Company[];
 createDraft(draft:Draft): DraftResult;
 markSeen(id:number,revision:number):void;
}
