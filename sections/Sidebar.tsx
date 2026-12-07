import {branding} from '../config/branding';
import type {NavigationItem} from '../config/navigation/types';
function Navigation({items}:{items:readonly NavigationItem[]}){return <nav id="umdsPrimaryNav" className="sidebar__nav" aria-label="Основная навигация"><ul>{items.map(item=><li key={item.id}>{item.href?<a href={item.href} className={item.id==='overview'?'active':undefined} aria-current={item.id==='overview'?'page':undefined} aria-label={item.label}><span className="umds-nav-glyph"><i className={'fa-solid '+item.icon+' icon'} aria-hidden="true"/>{item.activityCount&&<span className="umds-nav-count" data-umds-count={item.id} data-count-kind="activity" aria-hidden="true" hidden>0</span>}</span><span className="umds-nav-label">{item.label}</span></a>:<span className="umds-nav-inactive-module" role="link" aria-disabled="true" aria-label={item.label}><i className={'fa-solid '+item.icon+' icon'} aria-hidden="true"/><span className="umds-nav-label">{item.label}</span></span>}</li>)}</ul></nav>}
export function Sidebar({items}:{items:readonly NavigationItem[]}){return (<aside className="sidebar" id="sidebar">
    <div className="sidebar__logo"><div className="sidebar__logo-mark"><i className="fa-solid fa-chart-line"></i></div><span className="sidebar__logo-text">{branding.name}</span></div>
    <Navigation items={items}/>
    <button type="button" className="umds-rail-toggle" aria-label="Свернуть меню" aria-controls="umdsPrimaryNav" aria-expanded="true"><i className="fa-solid fa-chevron-left" aria-hidden="true"></i></button>
    <div className="sidebar__footer"><div className="user-menu" id="userMenu">
        <button className="user-menu__trigger" id="userTrigger" aria-label="Личный кабинет" aria-controls="userDropdown" aria-expanded="false" type="button">
          <span className="avatar" aria-hidden="true">А</span><span className="name">Профиль</span>
        </button>
        <div className="user-menu__dropdown" id="userDropdown">
          <div className="user-menu__header"><div className="avatar">А</div><div className="info"><strong>Администратор</strong><small>demo@example.com</small></div></div>
          <ul className="user-menu__list">
            <li><button type="button" id="umdsProfileOpen"><i className="fa-solid fa-user icon" aria-hidden="true"></i> Мой профиль</button></li>
            <li><button type="button" id="umdsThemeOpen"><i className="fa-solid fa-desktop icon" aria-hidden="true"></i> Системная тема <i className="fa-solid fa-chevron-right" aria-hidden="true"></i></button></li>
            <li className="divider" aria-hidden="true"></li>
            <li><button id="platform-demo-logout" type="button" disabled aria-disabled="true"><i className="fa-solid fa-right-from-bracket icon" aria-hidden="true"></i> Выйти (демо)</button></li>
          </ul>
          <div id="umdsProfilePanel" hidden><button type="button" data-umds-back="">← Назад</button><h3>Мой профиль</h3><p>Администратор · demo@example.com</p><p>Персональные данные (демо)</p></div>
          <div id="umdsThemePanel" hidden><h3 tabIndex={-1}>Системная тема</h3>
            <div className="essential-controls umds-theme-controls"><fieldset className="umds-radio-group"><legend>Цветовая тема</legend><label><input type="radio" name="umds-theme-choice" value="light" /> Светлая</label><label><input type="radio" name="umds-theme-choice" value="dark" /> Тёмная</label><label><input type="radio" name="umds-theme-choice" value="auto" aria-describedby="umdsAutoThemeNote" /> Автоматически</label><small id="umdsAutoThemeNote">По системной теме устройства</small></fieldset>
            <div className="umds-theme-group"><label className="umds-switch"><input type="checkbox" role="switch" id="umdsGlass" /><span className="umds-track" aria-hidden="true"></span><span>Режим стекла</span></label><fieldset id="umdsWallpaperPicker" hidden><legend>Фон</legend><div className="umds-wallpaper-switcher"><button type="button" id="umdsWallpaperPrev" aria-label="Предыдущий фон"><i className="fa-solid fa-chevron-left" aria-hidden="true"></i></button><div className="umds-wallpaper-specimen"><div className="umds-wallpaper-preview" aria-hidden="true"></div><span id="umdsWallpaperName" role="status" aria-live="polite">Midnight Depth</span><div className="umds-wallpaper-indicators" aria-hidden="true"><span data-wallpaper-indicator="midnight"></span><span data-wallpaper-indicator="aurora"></span><span data-wallpaper-indicator="pietra"></span></div></div><button type="button" id="umdsWallpaperNext" aria-label="Следующий фон"><i className="fa-solid fa-chevron-right" aria-hidden="true"></i></button></div></fieldset></div><fieldset className="umds-radio-group"><legend>Размер шрифта</legend><label><input type="radio" name="umds-type-choice" value="small" /> Мелкий</label><label><input type="radio" name="umds-type-choice" value="standard" /> Стандартный</label><label><input type="radio" name="umds-type-choice" value="large" /> Крупный</label></fieldset></div>
            <button type="button" data-umds-back=""><i className="fa-solid fa-arrow-left" aria-hidden="true"></i> Назад</button>
          </div>
        </div>
      </div></div>
  </aside>);}
