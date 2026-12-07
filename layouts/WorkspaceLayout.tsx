import type {ReactNode} from 'react';
import type {NavigationItem} from '../config/navigation/types';
import {Sidebar} from '../sections/Sidebar';
import {Content} from '../sections/Content';
import {Footer} from '../sections/Footer';
import {MobileControls,NotificationControls} from '../modules/workspace/WorkspaceControls';
// Stable composition: outer shell is the preview mount. No rerender of controller-owned nodes.
export function WorkspaceLayout({navigation,children}:{navigation:readonly NavigationItem[];children:ReactNode}){return <><MobileControls/><Sidebar items={navigation}/><NotificationControls/><div className="main"><Content>{children}</Content><Footer/></div></>}
