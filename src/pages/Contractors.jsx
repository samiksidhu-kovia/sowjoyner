import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import FormSuccess from "@/components/shared/FormSuccess";
import MultiStepForm from "@/components/shared/MultiStepForm";
import ContractorsHero from "@/components/contractors/ContractorsHero";
import ContractorsPathwayStrip from "@/components/contractors/ContractorsPathwayStrip";
import ContractorsBenefits from "@/components/contractors/ContractorsBenefits";
import ContractorsProfileStrength from "@/components/contractors/ContractorsProfileStrength";
import ContractorsCategories from "@/components/contractors/ContractorsCategories";
import ContractorsWhatHappens from "@/components/contractors/ContractorsWhatHappens";
import ContractorsFinalCTA from "@/components/contractors/ContractorsFinalCTA";

const contractorCategories = [
  "Transportation Contractors",
  "Healthcare Support Professionals",
  "Admin & Remote Professionals",
  "Skilled Trades Contractors",
  "Hospitality Contractors",
  "Sales & Marketing Contractors",
  "Logistics & Warehouse Contractors",
  "Business Service Providers",
];

function Field({ label, children }) {
  return (
    <div>
      <label className="block text-[12px] font-body font-semibold text-sba-charcoal/70 mb-1.5">{label}</label>
      {children}
    </div>
  );
}

export default function Contractors() {
  const [form, setForm] = useState({
    full_name: "", email: "", phone: "", city_state: "",
    contractor_category: "", services_offered: "", years_experience: "",
    certifications_licenses: "", website_portfolio: "", availability: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    await base44.entities.ContractorProfile.create({
      ...form,
      years_experience: Number(form.years_experience) || 0,
    });
    setLoading(false);
    setSubmitted(true);
  };

  const update = (field, value) => setForm((p) => ({ ...p, [field]: value }));

  return (
    <>
      <ContractorsHero />
      <ContractorsPathwayStrip />
      <ContractorsBenefits />
      <ContractorsProfileStrength />
      <ContractorsCategories />
      <ContractorsWhatHappens />

      {/* Contractor Registration Form */}
      <section id="register" className="bg-white px-4 py-14 md:py-20">
        <div className="sba-container">
          <div className="max-w-2xl mx-auto mb-8 md:mb-10 text-center">
            <p className="sba-label">Register</p>
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-sba-navy mb-3 leading-tight">
              Create Your Contractor Profile
            </h2>
            <div className="sba-gold-line mx-auto mb-4" />
            <p className="text-base text-sba-charcoal/70 font-body leading-relaxed">
              Share your services, experience, certifications, and availability so SBA can better understand your professional capabilities and potential fit within the contractor network.
            </p>
          </div>

          {submitted ? <FormSuccess /> : (
            <div className="max-w-2xl mx-auto bg-white rounded-2xl border border-sba-cream p-6 md:p-8 shadow-[0_2px_12px_rgba(0,0,0,0.05)]">
              <MultiStepForm
                steps={[
                  {
                    title: "Contact Info",
                    content: (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <Field label="Full Name"><input required placeholder="Full Name" value={form.full_name} onChange={(e) => update("full_name", e.target.value)} className="sba-input !py-3.5" /></Field>
                        <Field label="Email"><input required type="email" placeholder="Email" value={form.email} onChange={(e) => update("email", e.target.value)} className="sba-input !py-3.5" /></Field>
                        <Field label="Phone"><input required placeholder="Phone" value={form.phone} onChange={(e) => update("phone", e.target.value)} className="sba-input !py-3.5" /></Field>
                        <Field label="City / State"><input placeholder="City / State" value={form.city_state} onChange={(e) => update("city_state", e.target.value)} className="sba-input !py-3.5" /></Field>
                      </div>
                    ),
                  },
                  {
                    title: "Services",
                    content: (
                      <>
                        <Field label="Contractor Category">
                          <select value={form.contractor_category} onChange={(e) => update("contractor_category", e.target.value)} className="sba-input !py-3.5">
                            <option value="">Contractor Category</option>
                            {contractorCategories.map((c) => <option key={c} value={c}>{c}</option>)}
                          </select>
                        </Field>
                        <Field label="Services Offered"><textarea rows={3} placeholder="Services Offered" value={form.services_offered} onChange={(e) => update("services_offered", e.target.value)} className="sba-input !py-3.5" /></Field>
                        <Field label="Years of Experience"><input type="number" min="0" placeholder="Years of Experience" value={form.years_experience} onChange={(e) => update("years_experience", e.target.value)} className="sba-input !py-3.5" /></Field>
                      </>
                    ),
                  },
                  {
                    title: "Credentials",
                    content: (
                      <>
                        <Field label="Certifications / Licenses"><textarea rows={2} placeholder="Certifications / Licenses" value={form.certifications_licenses} onChange={(e) => update("certifications_licenses", e.target.value)} className="sba-input !py-3.5" /></Field>
                        <Field label="Website or Portfolio Link"><input placeholder="Website or Portfolio Link" value={form.website_portfolio} onChange={(e) => update("website_portfolio", e.target.value)} className="sba-input !py-3.5" /></Field>
                        <Field label="Availability"><input placeholder="Availability" value={form.availability} onChange={(e) => update("availability", e.target.value)} className="sba-input !py-3.5" /></Field>
                      </>
                    ),
                  },
                ]}
                submitLabel="Submit Contractor Profile"
                loading={loading}
                onSubmit={handleSubmit}
                disclaimer="Submitting a contractor profile does not guarantee project work, client referrals, contractor placement, partnership, or program approval. All opportunities are subject to eligibility, availability, partner needs, review, and approval."
              />
            </div>
          )}
        </div>
      </section>

      <ContractorsFinalCTA />
    </>
  );
}