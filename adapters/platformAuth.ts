export interface LoginInput {login:string;password:string}
export interface PlatformSession {displayName:string;capabilities:{overview:boolean;provisioning:boolean}}
export type LoginResult={ok:true;session:PlatformSession}|{ok:false;message:string};
export interface PlatformAuthAdapter {signIn(input:LoginInput):Promise<LoginResult>;signOut():Promise<void>}
