import { ClosingCta } from "@/components/home/ClosingCta";
import { Collaborations } from "@/components/home/Collaborations";
import { Hero } from "@/components/home/Hero";
import { Manifesto } from "@/components/home/Manifesto";
import { Portfolio } from "@/components/home/Portfolio";
import { Services } from "@/components/home/Services";
import { getCollaborations, getProjects, getServices, getSiteSettings } from "@/lib/content";

/** Inicio (SPEC §4.A). Contenido desde Sanity, con respaldo en mockData. */
export default async function Home() {
  const [siteSettings, projects, services, collaborations] = await Promise.all([
    getSiteSettings(),
    getProjects(),
    getServices(),
    getCollaborations(),
  ]);

  // Destacados primero para las tarjetas del hero.
  const heroProjects = [...projects].sort((a, b) => Number(b.featured) - Number(a.featured) || a.order - b.order);

  return (
    <>
      <Hero title={siteSettings.heroTitle} subtitle={siteSettings.heroSubtitle} projects={heroProjects} />
      <Manifesto text={siteSettings.manifestoText} />
      <Services services={services} />
      <Portfolio projects={projects} />
      <Collaborations items={collaborations} />
      <ClosingCta />
    </>
  );
}
