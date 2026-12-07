// Canonical UMDS Charts & Analytics / Overview Cards summary markup.
// Styling is owned by the pinned components/charts.css imported by theme/theme.css.
export type OverviewMetric={id:string;label:string;value:number};
export function OverviewCards({metrics,labelledBy}:{metrics:readonly OverviewMetric[];labelledBy:string}){
 return <div className="umds-overview-grid" role="group" aria-labelledby={labelledBy} data-chart-variant="summary">
  {metrics.map(metric=><article key={metric.id} className="umds-overview-card" data-overview={metric.id}><span className="umds-overview-label">{metric.label}</span><strong className="umds-overview-value" data-dashboard-metric={metric.id}>{metric.value}</strong></article>)}
 </div>
}
