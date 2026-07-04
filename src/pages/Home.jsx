import React from "react";
import HomeHero from "@/components/home/HomeHero";
import PathwayMarquee from "@/components/home/PathwayMarquee";
import FindYourPath from "@/components/home/FindYourPath";
import WhoWeAre from "@/components/home/WhoWeAre";
import WhoWeServe from "@/components/home/WhoWeServe";
import CoreFocus from "@/components/home/CoreFocus";
import OpportunityPathways from "@/components/home/OpportunityPathways";
import StabilityTimeline from "@/components/home/StabilityTimeline";
import Ecosystem from "@/components/home/Ecosystem";
import ImpactLoop from "@/components/home/ImpactLoop";
import Values from "@/components/home/Values";
import HomeCTA from "@/components/home/HomeCTA";

export default function Home() {
  return (
    <>
      <HomeHero />
      <PathwayMarquee />
      <FindYourPath />
      <WhoWeAre />
      <WhoWeServe />
      <CoreFocus />
      <OpportunityPathways />
      <StabilityTimeline />
      <Ecosystem />
      <ImpactLoop />
      <Values />
      <HomeCTA />
    </>
  );
}