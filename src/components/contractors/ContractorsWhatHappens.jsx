import React from "react";
import { ClipboardCheck, Search, MessageSquare, GitBranch } from "lucide-react";
import Timeline from "@/components/shared/Timeline";

const steps = [
  { icon: ClipboardCheck, title: "Profile Received", desc: "SBA receives your contractor information and service details." },
  { icon: Search, title: "Review Begins", desc: "The team reviews your services, experience, credentials, location, and availability." },
  { icon: MessageSquare, title: "Follow-Up May Happen", desc: "SBA may contact you for clarification, documents, or next steps." },
  { icon: GitBranch, title: "Future Pathways", desc: "If there is a fit, SBA may connect you with project, employer, partner, or ecosystem opportunities." },
];

export default function ContractorsWhatHappens() {
  return (
    <section className="bg-sba-cream px-4 py-14 md:py-20">
      <div className="sba-container">
        <div className="max-w-2xl mb-8 md:mb-10">
          <p className="sba-label">After You Register</p>
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-sba-navy mb-2">What Happens After You Register</h2>
          <div className="sba-gold-line mb-4" />
        </div>
        <Timeline steps={steps} />
      </div>
    </section>
  );
}