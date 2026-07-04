import React from "react";
import { Inbox, Search, PhoneCall, Compass } from "lucide-react";
import Timeline from "@/components/shared/Timeline";

const steps = [
  { icon: Inbox, title: "Application Received", desc: "SBA receives your housing request and basic information." },
  { icon: Search, title: "Review Begins", desc: "The team reviews eligibility, timing, availability, and program fit." },
  { icon: PhoneCall, title: "Follow-Up Contact", desc: "SBA may contact you for additional information, documents, or clarification." },
  { icon: Compass, title: "Decision or Next Step", desc: "If appropriate, SBA will explain available options, next steps, or alternative resources." },
];

export default function HousingWhatToExpect() {
  return (
    <section className="bg-sba-cream px-4 py-14 md:py-20">
      <div className="sba-container">
        <div className="max-w-2xl mb-8 md:mb-10">
          <p className="sba-label">What to Expect</p>
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-sba-navy mb-2">What to Expect After You Apply</h2>
          <div className="sba-gold-line" />
        </div>
        <Timeline steps={steps} />
      </div>
    </section>
  );
}