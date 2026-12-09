import {useState,useRef,type FormEvent} from 'react';
import {AuthLayout} from '../../../layouts/AuthLayout';
import type {PlatformAuthAdapter,PlatformSession} from '../../../adapters/platformAuth';
export function PlatformLoginPage({adapter,onAuthenticated}:{adapter:PlatformAuthAdapter;onAuthenticated:(session:PlatformSession)=>void}){
 const [login,setLogin]=useState(''),[password,setPassword]=useState(''),[error,setError]=useState(''),[pending,setPending]=useState(false);
 const busy=useRef(false);
 async function submit(e:FormEvent<HTMLFormElement>){
  e.preventDefault();if(busy.current)return;
  busy.current=true;setPending(true);setError('');
  try{const result=await adapter.signIn({login,password});setPassword('');if(result.ok)onAuthenticated(result.session);else setError(result.message)}
  catch{setPassword('');setError('Не удалось выполнить вход. Повторите попытку.')}
  finally{busy.current=false;setPending(false)}
 }
 return <AuthLayout titleId="platform-login-title" description="Администрирование платформы и работа компании разграничены. Вход в административное пространство Platform."><header className="aster-auth-heading"><p className="aster-auth-muted">Начало работы · Platform</p><h1 id="platform-login-title" className="aster-auth-title">Вход в систему</h1><p className="aster-auth-description">Введите логин и пароль для входа в демонстрационное пространство Platform.</p></header>
 <form onSubmit={submit} aria-busy={pending} className="aster-auth-form umds-width-bounded">
 <div className="field umds-width-bounded"><label htmlFor="platform-login">Логин</label><input id="platform-login" name="login" value={login} onChange={e=>{setLogin(e.target.value);setError('')}} required autoComplete="username" disabled={pending}/></div>
 <div className="field umds-width-bounded"><label htmlFor="platform-password">Пароль</label><input id="platform-password" name="password" type="password" value={password} onChange={e=>{setPassword(e.target.value);setError('')}} required autoComplete="current-password" disabled={pending}/></div>
 {error&&<p role="alert" className="aster-auth-error">{error}</p>}
 <button className="button primary umds-width-intrinsic" type="submit" disabled={pending}><i className="fa-solid fa-arrow-right-to-bracket" aria-hidden="true"/> {pending?'Вход…':'Войти'}</button>
 </form><p className="hint umds-hint--grouped">Только синтетические данные: demo / demo-only; demo-owner / demo-only. Не вводите реальные учётные данные VDMS.</p></AuthLayout>;
}
