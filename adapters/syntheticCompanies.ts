import type {CompaniesAdapter,Company} from '../pages/companies/types';
import {companyFixtures} from '../fixtures/companies';
export function createSyntheticCompaniesAdapter():CompaniesAdapter{
 let records=companyFixtures(),nextId=26;
 return {
 snapshot:()=>records,
 createDraft({code,name}){
 code=code.trim();name=name.trim();
 if(code.length<2||code.length>63||! /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(code))return {ok:false,field:'code',message:'Проверьте код компании.'};
 if(!name||name.length>200)return {ok:false,field:'name',message:'Укажите название компании.'};
 if(records.some(r=>r.code===code))return {ok:false,field:'code',message:'Такой код уже существует в демонстрации.'};
 const company:Company={id:nextId++,name,code,status:'draft',revision:1,seen:false};records=[company,...records];return {ok:true,company};
 },
 markSeen(id,revision){records=records.map(r=>r.id===id&&r.revision===revision?{...r,seen:true}:r);}
 };
}
