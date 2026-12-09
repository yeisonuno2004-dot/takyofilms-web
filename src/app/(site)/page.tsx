import { ClosingCta } from "@/components/home/ClosingCta";
import { Collaborations } from "@/components/home/Collaborations";
import { Hero } from "@/components/home/Hero";
import { Manifesto } from "@/components/home/Manifesto";
import { Portfolio } from "@/components/home/Portfolio";
import { Services } from "@/components/home/Services";
import { collaborations, projects, services, siteSettings } from "@/data/mockData";

/**
 * Inicio (SPEC §4.A). Por ahora lee `src/data/mockData.ts`;
 * en la Fase 4 se reemplaza por consultas GROQ a Sanity.
 */
export default function Home() {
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
