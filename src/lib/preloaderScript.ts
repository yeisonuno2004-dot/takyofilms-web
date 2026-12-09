export const PRELOADER_STORAGE_KEY = "takyo-preloaded";

/**
 * Se ejecuta en <head> antes del primer pintado (ver `src/app/layout.tsx`):
 * salta el preloader si ya se vio en esta sesión o con movimiento reducido.
 */
export const preloaderBootScript = `try{if(sessionStorage.getItem("${PRELOADER_STORAGE_KEY}")||matchMedia("(prefers-reduced-motion: reduce)").matches){document.documentElement.dataset.preloaded="true"}}catch(e){}`;
