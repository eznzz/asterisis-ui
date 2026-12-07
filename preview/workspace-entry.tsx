import {createRoot} from 'react-dom/client';
import {flushSync} from 'react-dom';
import {WorkspaceLayout} from '../layouts/WorkspaceLayout';
import {platformNavigation} from '../config/navigation/platform';
import {WorkspacePreview} from './WorkspacePreview';
// Deferred before canonical scripts. Render exactly once; pinned controllers bind after commit.
const shell=document.querySelector<HTMLElement>('.aster-shell')!;
const root=createRoot(shell);
flushSync(()=>root.render(<WorkspaceLayout navigation={new URLSearchParams(location.search).get('platform')==='demo'?platformNavigation.map(item=>item.id==='overview'?{...item,label:'Обзор',href:'#dashboard'}:item):platformNavigation}><WorkspacePreview/></WorkspaceLayout>));
shell.dataset.asterWorkspace='react';
