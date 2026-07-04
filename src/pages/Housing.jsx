import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import FormSuccess from "@/components/shared/FormSuccess";
import MultiStepForm from "@/components/shared/MultiStepForm";
import HousingHero from "@/components/housing/HousingHero";
import HousingPathwayStrip from "@/components/housing/HousingPathwayStrip";
import HousingIntro from "@/components/housing/HousingIntro";
import HousingWhoServes from "@/components/housing/HousingWhoServes";
import HousingFeatures from "@/components/housing/HousingFeatures";
import HousingWhatToExpect from "@/components/housing/HousingWhatToExpect";
import HousingFinalCTA from "@/components/housing/HousingFinalCTA";

const applicantTypes = [
  "Medical Professional", "Traveling Worker", "Individual Relocating for Work",
  "Family in Transition", "Sojourner", "Ministry-Connected Participant",
  "Referral-Based Guest", "Other",
];

function Field({ label, children }) {
  return (
    <div>
      <label className="block text-[12px] font-body font-semibold text-sba-charcoal/70 mb-1.5">{label}</label>
      {children}
    </div>
  );
}

export default function Housing() {
  const [form, setForm] = useState({
    full_name: "", email: "", phone: "", current_city_state: "",
    applicant_type: "", desired_move_in_date: "", expected_length_of_stay: "",
    number_of_occupants: "", housing_reason: "", housing_need_details: "",
    has_referral: false, referral_name: "", consent: false,
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    await base44.entities.HousingApplication.create({
      ...form,
      number_of_occupants: Number(form.number_of_occupants) || 1,
    });
    setLoading(false);
    setSubmitted(true);
  };

  const update = (field, value) => setForm((p) => ({ ...p, [field]: value }));

  return (
    <>
      <HousingHero />
      <HousingPathwayStrip />
      <HousingIntro />
      <HousingWhoServes />
      <HousingFeatures />
      <HousingWhatToExpect />

      {/* Application Form */}
      <section id="apply" className="bg-white px-4 py-14 md:py-20">
        <div className="sba-container">
          {/* Intro card */}
          <div className="max-w-2xl mx-auto mb-8 md:mb-10 text-center">
            <p className="sba-label">Apply</p>
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-sba-navy mb-3 leading-tight">
              Start Your Housing Application
            </h2>
            <div className="sba-gold-line mx-auto mb-4" />
            <p className="text-base text-sba-charcoal/70 font-body leading-relaxed">
              Complete the form below so SBA can review your housing need. Submitting an application does not guarantee approval, placement, or availability.
            </p>
          </div>

          {submitted ? (
            <FormSuccess />
          ) : (
            <div className="max-w-2xl mx-auto bg-white rounded-2xl border border-sba-cream p-6 md:p-8 shadow-[0_2px_12px_rgba(0,0,0,0.05)]">
              <MultiStepForm
                steps={[
                  {
                    title: "Basic Information",
                    content: (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <Field label="Full Name">
                          <input type="text" required placeholder="Full Name" value={form.full_name} onChange={(e) => update("full_name", e.target.value)} className="sba-input !py-3.5" />
                        </Field>
                        <Field label="Email">
                          <input type="email" required placeholder="Email" value={form.email} onChange={(e) => update("email", e.target.value)} className="sba-input !py-3.5" />
                        </Field>
                        <Field label="Phone">
                          <input type="tel" required placeholder="Phone" value={form.phone} onChange={(e) => update("phone", e.target.value)} className="sba-input !py-3.5" />
                        </Field>
                        <Field label="Current City / State">
                          <input type="text" placeholder="Current City / State" value={form.current_city_state} onChange={(e) => update("current_city_state", e.target.value)} className="sba-input !py-3.5" />
                        </Field>
                      </div>
                    ),
                  },
                  {
                    title: "Housing Need",
                    content: (
                      <>
                        <Field label="Type of Applicant">
                          <select required value={form.applicant_type} onChange={(e) => update("applicant_type", e.target.value)} className="sba-input !py-3.5">
                            <option value="">Type of Applicant</option>
                            {applicantTypes.map((t) => <option key={t} value={t}>{t}</option>)}
                          </select>
                        </Field>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                          <Field label="Desired Move-In Date">
                            <input type="date" value={form.desired_move_in_date} onChange={(e) => update("desired_move_in_date", e.target.value)} className="sba-input !py-3.5" />
                          </Field>
                          <Field label="Expected Length of Stay">
                            <input type="text" placeholder="Expected Length of Stay" value={form.expected_length_of_stay} onChange={(e) => update("expected_length_of_stay", e.target.value)} className="sba-input !py-3.5" />
                          </Field>
                          <Field label="Number of Occupants">
                            <input type="number" min="1" placeholder="Number of Occupants" value={form.number_of_occupants} onChange={(e) => update("number_of_occupants", e.target.value)} className="sba-input !py-3.5" />
                          </Field>
                        </div>
                        <Field label="Reason for Housing">
                          <input type="text" placeholder="Work, medical assignment, relocation, family transition, ministry participation, or another reason" value={form.housing_reason} onChange={(e) => update("housing_reason", e.target.value)} className="sba-input !py-3.5" />
                        </Field>
                      </>
                    ),
                  },
                  {
                    title: "Referral & Consent",
                    content: (
                      <>
                        <Field label="Housing Need Details">
                          <textarea rows={4} placeholder="Briefly explain your housing need" value={form.housing_need_details} onChange={(e) => update("housing_need_details", e.target.value)} className="sba-input !py-3.5" />
                        </Field>
                        <div className="flex items-center gap-3">
                          <input type="checkbox" id="referral" checked={form.has_referral} onChange={(e) => update("has_referral", e.target.checked)} className="accent-sba-forest w-4 h-4" />
                          <label htmlFor="referral" className="text-sm text-sba-charcoal/70 font-body">Do you have a referral?</label>
                        </div>
                        {form.has_referral && (
                          <Field label="Referral Name / Organization">
                            <input type="text" placeholder="Referral Name / Organization" value={form.referral_name} onChange={(e) => update("referral_name", e.target.value)} className="sba-input !py-3.5" />
                          </Field>
                        )}
                        <div className="border border-dashed border-sba-cream rounded-lg p-4 text-center">
                          <p className="text-xs text-sba-charcoal/50 font-body mb-1">Document Upload (Optional)</p>
                          <p className="text-[11px] text-sba-charcoal/40 font-body italic">Placeholder for future file attachment support.</p>
                          <input type="file" disabled className="hidden" />
                        </div>
                        <div className="flex items-start gap-3">
                          <input type="checkbox" id="consent" required checked={form.consent} onChange={(e) => update("consent", e.target.checked)} className="accent-sba-forest w-4 h-4 mt-1" />
                          <label htmlFor="consent" className="text-sm text-sba-charcoal/60 font-body leading-relaxed">
                            I understand that submitting this form does not guarantee housing approval and that eligibility, availability, compliance, and program review may be required.
                          </label>
                        </div>
                      </>
                    ),
                  },
                ]}
                submitLabel="Submit Application"
                loading={loading}
                onSubmit={handleSubmit}
                disclaimer="Submitting an application does not guarantee housing, placement, renewal, or program approval. All housing opportunities are subject to eligibility, availability, compliance, review, and approval."
              />
            </div>
          )}
        </div>
      </section>

      <HousingFinalCTA />
    </>
  );
}