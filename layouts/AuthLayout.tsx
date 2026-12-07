import {useEffect,useState,type ReactNode} from 'react';
import {branding} from '../config/branding';
export function AuthLayout({children,titleId,description}:{children:ReactNode;titleId:string;description:string}){
 const [dark,setDark]=useState(()=>document.body.classList.contains('dark'));
 useEffect(()=>{const sync=()=>setDark(document.body.classList.contains('dark'));const observer=new MutationObserver(sync);observer.observe(document.body,{attributes:true,attributeFilter:['class']});sync();return()=>observer.disconnect()},[]);
 function toggleTheme(){
  // The existing canonical UMDS preferences controller is the sole state owner.
  const input=document.querySelector<HTMLInputElement>('.aster-shell input[name="umds-theme-choice"][value="'+(dark?'light':'dark')+'"]');
  if(input){input.checked=true;input.dispatchEvent(new Event('change',{bubbles:true}));}
 }
 return <div className="aster-auth-layout">
  <aside className="aster-auth-visual" aria-label={branding.name}>
   <div className="aster-auth-brand"><span className="sidebar__logo-mark" aria-hidden="true">A</span><div><strong>{branding.name}</strong><small>{branding.tagline}</small></div></div>
   <div className="aster-auth-visual-copy"><p className="aster-auth-display">Одна платформа.<br/>Разные уровни доступа.</p><p>{description}</p></div>
   <footer>{branding.footer}</footer>
  </aside>
  <main className="aster-auth-main" aria-labelledby={titleId}>
   <div className="aster-auth-box">
    <div className="aster-auth-toolbar"><span className="aster-auth-muted">UI prototype / demo</span><button type="button" className="button secondary umds-width-intrinsic" aria-pressed={dark} onClick={toggleTheme}><i className={dark?'fa-solid fa-sun':'fa-solid fa-moon'} aria-hidden="true"/> {dark?'Светлая тема':'Тёмная тема'}</button></div>
    <section className="aster-auth-panel">{children}</section>
    <p className="aster-auth-reference">Эталон оформления: <a href="../components/">UMDS · Components</a></p>
   </div>
  </main>
 </div>;
}
