/* Synthetic preview host only. UMDS owns popup geometry, controls and count rendering.
   Seen and acknowledged are independent; reload resets demo records. */
(()=>{
'use strict';
const root=document.querySelector('.aster-shell'),$=id=>document.getElementById(id);
const names={overview:'Главная',layout:'Контейнеры'},severity={error:'Критическая',warning:'Предупреждение',info:'Информация'};
const records=[
{id:'demo-1',module:'overview',title:'Требуется проверка рабочего пространства',severity:'warning',attention:true},
{id:'demo-2',module:'layout',title:'Требуется проверка контейнера',severity:'error',attention:true},
{id:'demo-3',module:'overview',title:'Рабочее пространство обновлено',severity:'info'},
{id:'demo-4',module:'layout',title:'Добавлен демонстрационный контейнер',severity:'info'}
];
function needs(r){return !!r.attention&&!r.ack}
function dot(){const el=document.createElement('span');el.className='umds-dot umds-unseen-marker';el.setAttribute('role','img');el.setAttribute('aria-label','Новое');return el}
function row(r){const tr=document.createElement('tr'),td=document.createElement('td'),a=document.createElement('a'),title=document.createElement('strong'),meta=document.createElement('span'),arrow=document.createElement('i');tr.dataset.umdsUnseen=String(!r.seen);tr.dataset.umdsEvent=r.id;td.className='umds-data-name';a.className='umds-notification-item-link';a.href='#'+r.id;a.dataset.openEvent=r.id;title.textContent=r.title;meta.className='umds-event-meta';meta.textContent=names[r.module]+' · '+severity[r.severity]+(r.ack?' · Подтверждено':'');arrow.className='fa-solid fa-chevron-right umds-notification-chevron';arrow.setAttribute('aria-hidden','true');a.append(title,meta,arrow);if(!r.seen)td.append(dot());td.append(a);tr.append(td);return tr}
function fill(id,items){const el=$(id);el.replaceChildren();if(!items.length){const tr=document.createElement('tr'),td=document.createElement('td');td.textContent='Нет событий';tr.append(td);el.append(tr)}else items.forEach(r=>el.append(row(r)))}
function source(r){const tr=document.createElement('tr'),td=document.createElement('td'),a=document.createElement('button'),action=document.createElement('td');action.className='aster-event-action';tr.id=r.id;tr.dataset.umdsUnseen=String(!r.seen);td.className='umds-data-name';if(!r.seen)td.append(dot());a.type='button';a.className='umds-event-activate';a.dataset.viewEvent=r.id;a.textContent=r.title;td.append(a);if(needs(r)){const b=document.createElement('button');b.type='button';b.className='umds-seen-action';b.dataset.ackEvent=r.id;b.textContent='Подтвердить';action.append(b)}else action.textContent=r.ack?'Подтверждено':'—';tr.append(td,action);return tr}
for(const module of Object.keys(names)){const holder=$(module+'-events');holder.innerHTML='<div class="umds-data-scroll umds-width-fluid"><table class="umds-data-grid aster-event-grid" data-density="compact"><thead><tr><th scope="col">Демонстрационное событие</th><th scope="col" class="aster-event-action">Действие</th></tr></thead><tbody></tbody></table></div>';}
function render(){const counts={overview:0,layout:0};records.forEach(r=>{if(!r.seen)counts[r.module]++});root.dataset.umdsActivity=JSON.stringify(counts);root.dataset.umdsUnread=String(records.filter(needs).length);
const module=$('umdsEventModule').value,status=$('umdsEventStatus').value,level=$('umdsEventSeverity').value;
const match=r=>(!module||r.module===module)&&(!level||r.severity===level)&&(!status||(status==='attention'?needs(r):status==='unread'?!r.seen:status==='read'?r.seen:!!r.ack));
fill('umdsRecentEvents',records.slice(0,5));fill('umdsAttentionEvents',records.filter(r=>match(r)&&needs(r)));fill('umdsActivityEvents',records.filter(r=>match(r)&&!needs(r)));
for(const m of Object.keys(names))$(m+'-events').querySelector('tbody').replaceChildren(...records.filter(r=>r.module===m).map(source));
}
root.addEventListener('click',e=>{const open=e.target.closest('[data-open-event]'),view=e.target.closest('[data-view-event]'),ack=e.target.closest('[data-ack-event]');if(!open&&!view&&!ack)return;if(open&&(e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey))return;const r=records.find(r=>r.id===(open?.dataset.openEvent||view?.dataset.viewEvent||ack?.dataset.ackEvent));if(!r)return;if(open)e.preventDefault();if(ack)r.ack=true;else r.seen=true;render();const target=$(r.id);if(open){location.hash=r.module;target.scrollIntoView({block:'center'});root.dispatchEvent(new CustomEvent('umds:notification-opened',{bubbles:true}));}target.querySelector('[data-view-event]').focus({preventScroll:true});});
$('umdsSeenAll').addEventListener('click',()=>{records.forEach(r=>r.seen=true);render()});
for(const id of ['umdsEventModule','umdsEventStatus','umdsEventSeverity'])$(id).addEventListener('change',render);
render();
})();
