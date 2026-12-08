import { DESKTOP_LAYOUT_QUERY } from './desktopLayout';

/** inline <head> script: restore after-hours mode before first paint (desktop only) */
export const NIGHT_BOOT = `try{if(localStorage.getItem('cafe-lights')==='off'&&matchMedia('${DESKTOP_LAYOUT_QUERY}').matches){document.documentElement.setAttribute('data-night','')}}catch(e){}`;
