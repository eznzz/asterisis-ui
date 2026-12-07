import {createRoot} from 'react-dom/client';
import {flushSync} from 'react-dom';
import {WorkspaceLayout} from '../layouts/WorkspaceLayout';
import {platformNavigation} from '../config/navigation/platform';
import {WorkspacePreview} from './WorkspacePreview';
// Deferred before canonical scripts. Render exactly once; pinned controllers bind after commit.
const shell=document.querySelector<HTMLElement>('.aster-shell')!;
const root=createRoot(shell);
flushSync(()=>root.render(<WorkspaceLayout navigation={platformNavigation}><WorkspacePreview/></WorkspaceLayout>));
shell.dataset.asterWorkspace='react';
