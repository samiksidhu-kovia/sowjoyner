import React from "react";
import { Inbox, Search, MessageSquare, GitBranch } from "lucide-react";
import Timeline from "@/components/shared/Timeline";

const steps = [
  { icon: Inbox, title: "Inquiry Received", desc: "SBA receives your organization details and partnership interest." },
  { icon: Search, title: "Alignment Review", desc: "The team reviews your services, goals, location, and potential fit." },
  { icon: MessageSquare, title: "Follow-Up Conversation", desc: "SBA may contact you to discuss collaboration details and next steps." },
  { icon: GitBranch, title: "Partnership Pathway", desc: "If aligned, SBA may coordinate a partnership pathway, referral relationship, resource connection, or future collaboration." },
];

export default function PartnersWhatHappens() {
  return (
    <section className="bg-sba-cream px-4 py-14 md:py-20">
      <div className="sba-container">
        <div className="max-w-2xl mb-8 md:mb-10">
          <p className="sba-label">After You Inquire</p>
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-sba-navy mb-2">What Happens After You Inquire</h2>
          <div className="sba-gold-line mb-4" />
        </div>
        <Timeline steps={steps} />
      </div>
    </section>
  );
}