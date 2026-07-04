import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import FormSuccess from "@/components/shared/FormSuccess";
import MultiStepForm from "@/components/shared/MultiStepForm";
import CommunitySupportHero from "@/components/community/CommunitySupportHero";
import CommunitySupportPathwayStrip from "@/components/community/CommunitySupportPathwayStrip";
import CommunitySupportCategories from "@/components/community/CommunitySupportCategories";
import CommunitySupportFinalCTA from "@/components/community/CommunitySupportFinalCTA";

const supportTypes = [
  "Transportation Assistance",
  "Food Support",
  "Wellness Services",
  "Education",
  "Mentorship",
  "Financial Literacy",
  "Career Development",
  "Family Support",
  "Community Outreach",
  "Approved Partner Programs",
];

function Field({ label, children }) {
  return (
    <div>
      <label className="block text-[12px] font-body font-semibold text-sba-charcoal/70 mb-1.5">{label}</label>
      {children}
    </div>
  );
}

export default function Resources() {
  const [form, setForm] = useState({
    full_name: "", email: "", phone: "", support_type: "", need_details: "", connected_with_sba: false,
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const update = (field, value) => setForm((p) => ({ ...p, [field]: value }));

  const handleSubmit = async () => {
    setLoading(true);
    await base44.entities.ResourceRequest.create(form);
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <>
      <CommunitySupportHero />
      <CommunitySupportPathwayStrip />
      <CommunitySupportCategories />

      {/* Resource Request Form */}
      <section id="request-support" className="bg-sba-cream px-4 py-14 md:py-20">
        <div className="sba-container">
          <div className="max-w-2xl mx-auto mb-8 md:mb-10 text-center">
            <p className="sba-label">Request Support</p>
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-sba-navy mb-3 leading-tight">
              Request Community Support
            </h2>
            <div className="sba-gold-line mx-auto mb-4" />
            <p className="text-base text-sba-charcoal/70 font-body leading-relaxed">
              Share what kind of support you need so SBA can review your request and help point you toward available resource pathways when appropriate.
            </p>
          </div>

          {submitted ? <FormSuccess /> : (
            <div className="max-w-2xl mx-auto bg-white rounded-2xl border border-sba-cream p-6 md:p-8 shadow-[0_2px_12px_rgba(0,0,0,0.05)]">
              <MultiStepForm
                steps={[
                  {
                    title: "Contact",
                    content: (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <Field label="Full Name"><input required placeholder="Full Name" value={form.full_name} onChange={(e) => update("full_name", e.target.value)} className="sba-input !py-3.5" /></Field>
                        <Field label="Email"><input required type="email" placeholder="Email" value={form.email} onChange={(e) => update("email", e.target.value)} className="sba-input !py-3.5" /></Field>
                        <Field label="Phone"><input placeholder="Phone" value={form.phone} onChange={(e) => update("phone", e.target.value)} className="sba-input !py-3.5" /></Field>
                      </div>
                    ),
                  },
                  {
                    title: "Support Type",
                    content: (
                      <Field label="Type of Support Needed">
                        <select value={form.support_type} onChange={(e) => update("support_type", e.target.value)} className="sba-input !py-3.5">
                          <option value="">Type of Support Needed</option>
                          {supportTypes.map((t) => <option key={t} value={t}>{t}</option>)}
                        </select>
                      </Field>
                    ),
                  },
                  {
                    title: "Details",
                    content: (
                      <>
                        <Field label="Briefly explain your need"><textarea rows={3} placeholder="Briefly explain your need" value={form.need_details} onChange={(e) => update("need_details", e.target.value)} className="sba-input !py-3.5" /></Field>
                        <div className="flex items-center gap-3">
                          <input type="checkbox" id="sba-connected" checked={form.connected_with_sba} onChange={(e) => update("connected_with_sba", e.target.checked)} className="accent-sba-forest w-4 h-4" />
                          <label htmlFor="sba-connected" className="text-sm text-sba-charcoal/70 font-body">Are you currently connected with SBA?</label>
                        </div>
                      </>
                    ),
                  },
                ]}
                submitLabel="Submit Request"
                loading={loading}
                onSubmit={handleSubmit}
                disclaimer="Submitting a request does not guarantee assistance, services, resources, or program approval. Support options are subject to location, eligibility, availability, partner participation, review, and approval."
              />
            </div>
          )}
        </div>
      </section>

      <CommunitySupportFinalCTA />
    </>
  );
}