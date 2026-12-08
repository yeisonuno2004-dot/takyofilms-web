/**
 * Sanity Studio embebido. Todas las rutas bajo /studio se resuelven aquí.
 * https://github.com/sanity-io/next-sanity
 */
import { NextStudio } from "next-sanity/studio";

import config from "../../../../sanity.config";
import { isSanityConfigured } from "@/sanity/env";

export { metadata, viewport } from "next-sanity/studio";

export default function StudioPage() {
  if (!isSanityConfigured) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-bg-deep p-8 text-text-light">
        <div className="max-w-lg space-y-4 text-center">
          <p className="font-secondary text-xs tracking-[0.3em] text-accent-warm uppercase">
            Studio sin configurar
          </p>
          <h1 className="font-display text-3xl">Falta conectar Sanity</h1>
          <p className="text-text-muted">
            Crea el archivo <code className="text-accent-warm">.env.local</code> con{" "}
            <code className="text-accent-warm">NEXT_PUBLIC_SANITY_PROJECT_ID</code> y reinicia el
            servidor. Revisa <code>.env.local.example</code>.
          </p>
        </div>
      </main>
    );
  }
  return <NextStudio config={config} />;
}
