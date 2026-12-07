import type {ReactNode} from 'react';
export function AuthLayout({children}:{children:ReactNode}){
 return <main className="aster-auth-layout" aria-labelledby="platform-login-title"><section className="umds-container umds-container--full aster-auth-panel">{children}</section></main>;
}
