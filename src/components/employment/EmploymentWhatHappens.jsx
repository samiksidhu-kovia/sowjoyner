import React from "react";
import { Inbox, Search, PhoneCall, Compass } from "lucide-react";
import Timeline from "@/components/shared/Timeline";

const steps = [
  { icon: Inbox, title: "Application or Profile Received", desc: "SBA receives your information and selected opportunity interest." },
  { icon: Search, title: "Review Begins", desc: "The team reviews your skills, availability, category fit, and partner needs." },
  { icon: PhoneCall, title: "Follow-Up May Happen", desc: "SBA may contact you for additional information, documents, or next steps." },
  { icon: Compass, title: "Connection or Next Pathway", desc: "If there is a fit, SBA may guide you toward an opportunity, contractor pathway, resource, or partner connection." },
];

export default function EmploymentWhatHappens() {
  return (
    <section className="bg-sba-cream px-4 py-14 md:py-20">
      <div className="sba-container">
        <div className="max-w-2xl mb-8 md:mb-10">
          <p className="sba-label">What Happens Next</p>
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-sba-navy mb-2">What Happens After You Apply</h2>
          <div className="sba-gold-line" />
        </div>
        <Timeline steps={steps} />
      </div>
    </section>
  );
}