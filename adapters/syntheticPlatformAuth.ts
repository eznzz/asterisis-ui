import type {PlatformAuthAdapter} from './platformAuth';
// Public fictional credentials, not valid for VDMS. No transport or persistence.
export function createSyntheticPlatformAuth():PlatformAuthAdapter{
 return {async signIn({login,password}){return login==='demo'&&password==='demo-only'?{ok:true,session:{displayName:'Администратор',capabilities:{overview:true,provisioning:false}}}:login==='demo-owner'&&password==='demo-only'?{ok:true,session:{displayName:'Demo owner',capabilities:{overview:true,provisioning:true}}}:{ok:false,message:'Неверные демонстрационные логин или пароль.'}},async signOut(){}};
}
