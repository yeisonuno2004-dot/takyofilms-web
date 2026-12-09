"use client";

import { useSyncExternalStore } from "react";

/**
 * Estado del preloader compartido entre componentes.
 * Un script inline en el layout marca `<html data-preloaded="true">` antes
 * del primer pintado si el preloader ya se mostró en esta sesión o si el
 * usuario prefiere movimiento reducido.
 */
import { PRELOADER_STORAGE_KEY } from "./preloaderScript";

const EVENT = "takyo:preloaded";

export function markPreloaded() {
  try {
    sessionStorage.setItem(PRELOADER_STORAGE_KEY, "1");
  } catch {}
  document.documentElement.dataset.preloaded = "true";
  window.dispatchEvent(new Event(EVENT));
}

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  return () => window.removeEventListener(EVENT, cb);
}

/** `true` cuando el preloader terminó (o no se va a mostrar). */
export function usePreloaderDone() {
  return useSyncExternalStore(
    subscribe,
    () => document.documentElement.dataset.preloaded === "true",
    () => false,
  );
}
