import React from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PageTransition from "@/components/layout/PageTransition";
import MobileActionBar from "@/components/layout/MobileActionBar";

export default function SiteLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 pt-16 md:pt-20 pb-16 md:pb-0">
        <PageTransition />
      </main>
      <Footer />
      <MobileActionBar />
    </div>
  );
}