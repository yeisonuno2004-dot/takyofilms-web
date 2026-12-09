import type { Metadata } from "next";

import { AboutHero } from "@/components/about/AboutHero";
import { StorySplit } from "@/components/about/StorySplit";
import { TeamGrid } from "@/components/about/TeamGrid";
import { ValuesList } from "@/components/about/ValuesList";
import { ClosingCta } from "@/components/home/ClosingCta";
import { getProjects, getSiteSettings, getTeamMembers } from "@/lib/content";

export const metadata: Metadata = {
  title: "Nosotras",
  description: "Conoce al colectivo audiovisual detrás de TAKYOFILMS: nuestra historia, equipo y valores.",
};

export default async function AboutPage() {
  const [projects, siteSettings, teamMembers] = await Promise.all([
    getProjects(),
    getSiteSettings(),
    getTeamMembers(),
  ]);
  const mosaic = projects.map((p) => p.coverImage);

  return (
    <>
      <AboutHero images={mosaic} tagline="Un colectivo audiovisual que cuenta historias con identidad propia." />
      <StorySplit story={siteSettings.aboutStory} photos={siteSettings.btsPhotos} />
      <TeamGrid members={teamMembers} />
      <ValuesList values={siteSettings.values} />
      <ClosingCta />
    </>
  );
}
