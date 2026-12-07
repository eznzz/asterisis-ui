import {useLayoutEffect,useRef} from 'react';
export interface SheetController {open(source?:HTMLElement):boolean;close(reason?:string):boolean;readonly isOpen:boolean;destroy():void}
interface Options {onBeforeClose?:()=>boolean;onClose?:()=>void}
declare global {interface Window {UMDSSideSheet:{bind(dialog:HTMLDialogElement,options?:Options):SheetController}}}
export function useSideSheet(options:Options={}){
 const ref=useRef<HTMLDialogElement>(null),controller=useRef<SheetController|null>(null),latest=useRef(options);
 latest.current=options;
 useLayoutEffect(()=>{if(!ref.current)return;const instance=window.UMDSSideSheet.bind(ref.current,{onBeforeClose:()=>latest.current.onBeforeClose?.()??true,onClose:()=>latest.current.onClose?.()});controller.current=instance;return()=>{instance.destroy();controller.current=null}},[]);
 return [ref,controller] as const;
}
