import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import FormSuccess from "@/components/shared/FormSuccess";
import MultiStepForm from "@/components/shared/MultiStepForm";
import PartnersHero from "@/components/partners/PartnersHero";
import PartnersPathwayStrip from "@/components/partners/PartnersPathwayStrip";
import PartnersOpportunities from "@/components/partners/PartnersOpportunities";
import PartnersWhyPartner from "@/components/partners/PartnersWhyPartner";
import PartnersEcosystem from "@/components/partners/PartnersEcosystem";
import PartnersWhatHappens from "@/components/partners/PartnersWhatHappens";
import PartnersFinalCTA from "@/components/partners/PartnersFinalCTA";

const partnerTypeNames = [
  "Housing Partnerships",
  "Employer Partnerships",
  "Training & Education Partners",
  "Transportation Partners",
  "Food & Wellness Partners",
  "Ministry & Nonprofit Partners",
  "Business Service Partners",
  "Community Outreach Partners",
];

function Field({ label, children }) {
  return (
    <div>
      <label className="block text-[12px] font-body font-semibold text-sba-charcoal/70 mb-1.5">{label}</label>
      {children}
    </div>
  );
}

export default function Partners() {
  const [form, setForm] = useState({
    organization_name: "", contact_name: "", email: "", phone: "",
    website: "", partnership_type: "", partnership_details: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    await base44.entities.PartnerInquiry.create(form);
    setLoading(false);
    setSubmitted(true);
  };

  const update = (field, value) => setForm((p) => ({ ...p, [field]: value }));

  return (
    <>
      <PartnersHero />
      <PartnersPathwayStrip />
      <PartnersOpportunities />
      <PartnersWhyPartner />
      <PartnersEcosystem />
      <PartnersWhatHappens />

      {/* Partner Inquiry Form */}
      <section id="inquire" className="bg-white px-4 py-14 md:py-20">
        <div className="sba-container">
          <div className="max-w-2xl mx-auto mb-8 md:mb-10 text-center">
            <p className="sba-label">Inquire</p>
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-sba-navy mb-3 leading-tight">
              Submit a Partnership Inquiry
            </h2>
            <div className="sba-gold-line mx-auto mb-4" />
            <p className="text-base text-sba-charcoal/70 font-body leading-relaxed">
              Tell SBA about your organization, the type of partnership you are interested in, and how you would like to support housing, workforce, business, or community pathways.
            </p>
          </div>

          {submitted ? <FormSuccess /> : (
            <div className="max-w-2xl mx-auto bg-white rounded-2xl border border-sba-cream p-6 md:p-8 shadow-[0_2px_12px_rgba(0,0,0,0.05)]">
              <MultiStepForm
                steps={[
                  {
                    title: "Organization",
                    content: (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <Field label="Organization Name"><input required placeholder="Organization Name" value={form.organization_name} onChange={(e) => update("organization_name", e.target.value)} className="sba-input !py-3.5" /></Field>
                        <Field label="Contact Name"><input required placeholder="Contact Name" value={form.contact_name} onChange={(e) => update("contact_name", e.target.value)} className="sba-input !py-3.5" /></Field>
                        <Field label="Email"><input required type="email" placeholder="Email" value={form.email} onChange={(e) => update("email", e.target.value)} className="sba-input !py-3.5" /></Field>
                        <Field label="Phone"><input placeholder="Phone" value={form.phone} onChange={(e) => update("phone", e.target.value)} className="sba-input !py-3.5" /></Field>
                      </div>
                    ),
                  },
                  {
                    title: "Partnership Type",
                    content: (
                      <>
                        <Field label="Website"><input placeholder="Website" value={form.website} onChange={(e) => update("website", e.target.value)} className="sba-input !py-3.5" /></Field>
                        <Field label="Partnership Type">
                          <select value={form.partnership_type} onChange={(e) => update("partnership_type", e.target.value)} className="sba-input !py-3.5">
                            <option value="">Partnership Type</option>
                            {partnerTypeNames.map((t) => <option key={t} value={t}>{t}</option>)}
                          </select>
                        </Field>
                      </>
                    ),
                  },
                  {
                    title: "Details",
                    content: (
                      <Field label="How would you like to partner with SBA?"><textarea rows={4} placeholder="How would you like to partner with SBA?" value={form.partnership_details} onChange={(e) => update("partnership_details", e.target.value)} className="sba-input !py-3.5" /></Field>
                    ),
                  },
                ]}
                submitLabel="Submit Partnership Inquiry"
                loading={loading}
                onSubmit={handleSubmit}
                disclaimer="Submitting a partnership inquiry does not guarantee partnership approval, referral activity, program participation, or collaboration. All inquiries are subject to alignment, fit, review, availability, and approval."
              />
            </div>
          )}
        </div>
      </section>

      <PartnersFinalCTA />
    </>
  );
}