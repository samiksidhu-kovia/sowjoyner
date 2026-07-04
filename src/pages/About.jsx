import React from "react";
import AboutHero from "@/components/about/AboutHero";
import AboutGlanceStrip from "@/components/about/AboutGlanceStrip";
import AboutMissionVision from "@/components/about/AboutMissionVision";
import AboutPurpose from "@/components/about/AboutPurpose";
import AboutDifference from "@/components/about/AboutDifference";
import AboutEcosystem from "@/components/about/AboutEcosystem";
import AboutCTA from "@/components/about/AboutCTA";

export default function About() {
  return (
    <>
      <AboutHero />
      <AboutGlanceStrip />
      <AboutMissionVision />
      <AboutPurpose />
      <AboutDifference />
      <AboutEcosystem />
      <AboutCTA />
    </>
  );
}