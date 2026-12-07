import type {CompanyStatus} from '../../companies/types';
export type DashboardLanguage='ru'|'en'|'el';
type Props={language:DashboardLanguage;loadedCompanies:readonly {status:CompanyStatus}[];onOpenCompanies:()=>void;onOpenProvisioning?:()=>void};
const copy={
 ru:{title:'Обзор платформы',subtitle:'Управление платформой и доступные рабочие области',loaded:'Загружено компаний',provisioning:'Компаний в Provisioning',active:'Активных среди загруженных',note:'Показатели учитывают только загруженные в браузере записи, а не все компании платформы.',companies:'Открыть компании',operations:'Открыть Provisioning',security:'Безопасность',securityText:'Полномочия Reviewer и Platform Owner разделены.',system:'Системные настройки',systemText:'Почта, диагностика и журналы доступны в отдельных разделах.',demo:'Демонстрационные данные'},
 en:{title:'Platform overview',subtitle:'Platform administration and available workspaces',loaded:'Companies loaded',provisioning:'Companies in provisioning',active:'Active among loaded',note:'Counts cover records loaded in this browser, not platform-wide totals.',companies:'Open companies',operations:'Open provisioning',security:'Security',securityText:'Reviewer and Platform Owner permissions are separate.',system:'System settings',systemText:'Mail, diagnostics and logs belong to separate sections.',demo:'Demonstration data'},
 el:{title:'Επισκόπηση πλατφόρμας',subtitle:'Διαχείριση πλατφόρμας και διαθέσιμες ενότητες',loaded:'Φορτωμένες εταιρείες',provisioning:'Σε provisioning',active:'Ενεργές από τις φορτωμένες',note:'Οι μετρήσεις αφορούν μόνο τις εγγραφές που έχουν φορτωθεί.',companies:'Άνοιγμα εταιρειών',operations:'Άνοιγμα provisioning',security:'Ασφάλεια',securityText:'Ξεχωριστά δικαιώματα Reviewer και Platform Owner.',system:'Ρυθμίσεις συστήματος',systemText:'Ξεχωριστές ενότητες αλληλογραφίας, διαγνωστικών και καταγραφών.',demo:'Δεδομένα επίδειξης'}
} as const;
export function PlatformDashboard({language,loadedCompanies,onOpenCompanies,onOpenProvisioning}:Props){
 const t=copy[language],metrics=[{id:'loaded',label:t.loaded,value:loadedCompanies.length},{id:'provisioning',label:t.provisioning,value:loadedCompanies.filter(c=>c.status==='provisioning').length},{id:'active',label:t.active,value:loadedCompanies.filter(c=>c.status==='active').length}];
 return <section id="dashboard" className="aster-dashboard" lang={language} aria-labelledby="dashboard-title">
 <header><h1 className="umds-compact-title" id="dashboard-title">{t.title}</h1><p className="umds-compact-description">{t.subtitle}</p></header>
 <p className="aster-dashboard-muted">{t.demo}</p>
 <div className="umds-row umds-row--thirds">{metrics.map(m=><section key={m.id} className="umds-container umds-container--third aster-dashboard-metric"><h2>{m.label}</h2><strong data-dashboard-metric={m.id}>{m.value}</strong></section>)}</div>
 <p className="aster-dashboard-muted">{t.note}</p>
 <div className="aster-dashboard-actions"><button type="button" className="button primary umds-width-intrinsic" onClick={onOpenCompanies}>{t.companies}</button>{onOpenProvisioning&&<button type="button" className="button secondary umds-width-intrinsic" onClick={onOpenProvisioning}>{t.operations}</button>}</div>
 <div className="umds-row"><section className="umds-container umds-container--half"><h3>{t.security}</h3><p>{t.securityText}</p></section><section className="umds-container umds-container--half"><h3>{t.system}</h3><p>{t.systemText}</p></section></div>
 </section>
}
