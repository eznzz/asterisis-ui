import type {NavigationItem} from './types';
// Existing preview destinations only; host routing and permissions remain host-owned.
export const platformNavigation:readonly NavigationItem[]=[
 {id:'overview',label:'Главная',icon:'fa-house',href:'#overview',activityCount:true},
 {id:'layout',label:'Контейнеры',icon:'fa-chart-line',href:'#layout',activityCount:true},
 {id:'companies',label:'Компании',icon:'fa-users',href:'#companies'},
 {id:'modules',label:'Модули',icon:'fa-folder-open'}
];
