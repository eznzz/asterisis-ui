import {OverviewCards} from '../../../components/OverviewCards';
import type {CompanyStatus} from '../../companies/types';
export type DashboardLanguage='ru'|'en'|'el';
type Props={language:DashboardLanguage;loadedCompanies:readonly {status:CompanyStatus}[];onOpenCompanies:()=>void;onOpenProvisioning?:()=>void;demo?:boolean};
const copy={
 ru:{title:'Обзор платформы',subtitle:'Управление Central и состояние доступных рабочих областей',loaded:'Загружено компаний',provisioning:'Компаний в Provisioning',active:'Активных среди загруженных',note:'Показатели рассчитаны по загруженным в браузере компаниям, а не по всей платформе.',companies:'Открыть компании',operations:'Открыть Provisioning',security:'Безопасность',securityText:'Подтверждение Reviewer и полномочия Platform Owner разделены.',system:'Системные настройки',systemText:'Почта, диагностика и логи владельца находятся в отдельных разделах.',demo:'Демонстрационные данные'},
 en:{title:'Platform overview',subtitle:'Central management and current operational areas',loaded:'Companies loaded',provisioning:'Provisioning in progress',active:'Active among loaded',note:'Counts reflect the company records currently loaded in this browser, not platform-wide totals.',companies:'Open companies',operations:'Open provisioning',security:'Security',securityText:'Reviewer approvals and Platform Owner controls remain independent.',system:'System settings',systemText:'Mail services, diagnostics and owner-only logs are grouped separately.',demo:'Demonstration data'},
 el:{title:'Επισκόπηση πλατφόρμας',subtitle:'Κεντρική διαχείριση',loaded:'Φορτωμένες εταιρείες',provisioning:'Σε provisioning',active:'Ενεργές',note:'Οι μετρήσεις αφορούν μόνο τις φορτωμένες εγγραφές.',companies:'Εταιρείες',operations:'Provisioning',security:'Ασφάλεια',securityText:'Ανεξάρτητα δικαιώματα έγκρισης.',system:'Ρυθμίσεις',systemText:'Ξεχωριστές ενότητες υπηρεσιών και καταγραφής.',demo:'Δεδομένα επίδειξης'}
} as const;
export function PlatformDashboard({language,loadedCompanies,onOpenCompanies,onOpenProvisioning,demo=false}:Props){
 const t=copy[language],metrics=[{id:'loaded',label:t.loaded,value:loadedCompanies.length},{id:'provisioning',label:t.provisioning,value:loadedCompanies.filter(c=>c.status==='provisioning').length},{id:'active',label:t.active,value:loadedCompanies.filter(c=>c.status==='active').length}];
 return <section id="dashboard" className="aster-dashboard" lang={language} aria-labelledby="dashboard-title">
 <header><h1 className="umds-compact-title" id="dashboard-title">{t.title}</h1><p className="umds-compact-description">{t.subtitle}</p></header>
 {demo&&<p className="aster-dashboard-muted">{t.demo}</p>}
 <OverviewCards metrics={metrics} labelledBy="dashboard-title"/>
 <p className="aster-dashboard-muted">{t.note}</p>
 <div className="aster-dashboard-actions"><button type="button" className="button primary umds-width-intrinsic" onClick={onOpenCompanies}>{t.companies}</button>{onOpenProvisioning&&<button type="button" className="button secondary umds-width-intrinsic" onClick={onOpenProvisioning}>{t.operations}</button>}</div>
 <div className="umds-row"><section className="umds-container umds-container--half"><h3>{t.security}</h3><p>{t.securityText}</p></section><section className="umds-container umds-container--half"><h3>{t.system}</h3><p>{t.systemText}</p></section></div>
 </section>
}
