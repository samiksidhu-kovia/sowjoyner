import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import FormSuccess from "@/components/shared/FormSuccess";
import MultiStepForm from "@/components/shared/MultiStepForm";
import EmployersHero from "@/components/employers/EmployersHero";
import EmployersPathwayStrip from "@/components/employers/EmployersPathwayStrip";
import EmployersSolutions from "@/components/employers/EmployersSolutions";
import EmployersWhoSupported from "@/components/employers/EmployersWhoSupported";
import EmployersProcess from "@/components/employers/EmployersProcess";
import EmployersRequestTypes from "@/components/employers/EmployersRequestTypes";
import EmployersFinalCTA from "@/components/employers/EmployersFinalCTA";

const placementTypes = ["Temporary", "Permanent", "Contract", "Seasonal"];

function Field({ label, children }) {
  return (
    <div>
      <label className="block text-[12px] font-body font-semibold text-sba-charcoal/70 mb-1.5">{label}</label>
      {children}
    </div>
  );
}

export default function Employers() {
  const [form, setForm] = useState({
    business_name: "", contact_name: "", email: "", phone: "",
    business_location: "", industry: "", staffing_need: "",
    number_of_workers_needed: "", desired_start_date: "", placement_type: "", message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    await base44.entities.EmployerRequest.create({
      ...form,
      number_of_workers_needed: Number(form.number_of_workers_needed) || 1,
    });
    setLoading(false);
    setSubmitted(true);
  };

  const update = (field, value) => setForm((p) => ({ ...p, [field]: value }));

  return (
    <>
      <EmployersHero />
      <EmployersPathwayStrip />
      <EmployersSolutions />
      <EmployersWhoSupported />
      <EmployersProcess />
      <EmployersRequestTypes />

      {/* Employer Registration Form */}
      <section id="register" className="bg-white px-4 py-14 md:py-20">
        <div className="sba-container">
          <div className="max-w-2xl mx-auto mb-8 md:mb-10 text-center">
            <p className="sba-label">Register</p>
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-sba-navy mb-3 leading-tight">
              Submit an Employer Staffing Request
            </h2>
            <div className="sba-gold-line mx-auto mb-4" />
            <p className="text-base text-sba-charcoal/70 font-body leading-relaxed">
              Tell SBA about your organization, staffing need, timeline, and role requirements so the team can review the best next step.
            </p>
          </div>

          {submitted ? <FormSuccess /> : (
            <div className="max-w-2xl mx-auto bg-white rounded-2xl border border-sba-cream p-6 md:p-8 shadow-[0_2px_12px_rgba(0,0,0,0.05)]">
              <MultiStepForm
                steps={[
                  {
                    title: "Business Info",
                    content: (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <Field label="Business Name"><input required placeholder="Business Name" value={form.business_name} onChange={(e) => update("business_name", e.target.value)} className="sba-input !py-3.5" /></Field>
                        <Field label="Contact Name"><input required placeholder="Contact Name" value={form.contact_name} onChange={(e) => update("contact_name", e.target.value)} className="sba-input !py-3.5" /></Field>
                        <Field label="Email"><input required type="email" placeholder="Email" value={form.email} onChange={(e) => update("email", e.target.value)} className="sba-input !py-3.5" /></Field>
                        <Field label="Phone"><input placeholder="Phone" value={form.phone} onChange={(e) => update("phone", e.target.value)} className="sba-input !py-3.5" /></Field>
                        <Field label="Business Location"><input placeholder="Business Location" value={form.business_location} onChange={(e) => update("business_location", e.target.value)} className="sba-input !py-3.5" /></Field>
                        <Field label="Industry"><input placeholder="Industry" value={form.industry} onChange={(e) => update("industry", e.target.value)} className="sba-input !py-3.5" /></Field>
                      </div>
                    ),
                  },
                  {
                    title: "Staffing Need",
                    content: (
                      <>
                        <Field label="Staffing Need"><textarea rows={3} placeholder="Describe the staffing need" value={form.staffing_need} onChange={(e) => update("staffing_need", e.target.value)} className="sba-input !py-3.5" /></Field>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                          <Field label="Workers Needed"><input type="number" min="1" placeholder="Workers Needed" value={form.number_of_workers_needed} onChange={(e) => update("number_of_workers_needed", e.target.value)} className="sba-input !py-3.5" /></Field>
                          <Field label="Placement Type">
                            <select value={form.placement_type} onChange={(e) => update("placement_type", e.target.value)} className="sba-input !py-3.5">
                              <option value="">Placement Type</option>
                              {placementTypes.map((t) => <option key={t} value={t}>{t}</option>)}
                            </select>
                          </Field>
                        </div>
                      </>
                    ),
                  },
                  {
                    title: "Timeline & Message",
                    content: (
                      <>
                        <Field label="Desired Start Date"><input type="date" value={form.desired_start_date} onChange={(e) => update("desired_start_date", e.target.value)} className="sba-input !py-3.5" /></Field>
                        <Field label="Additional Message"><textarea rows={3} placeholder="Additional Message" value={form.message} onChange={(e) => update("message", e.target.value)} className="sba-input !py-3.5" /></Field>
                      </>
                    ),
                  },
                ]}
                submitLabel="Submit Employer Request"
                loading={loading}
                onSubmit={handleSubmit}
                disclaimer="Submitting a request does not guarantee candidate availability, staffing fulfillment, contractor placement, or program approval. All requests are subject to review, fit, availability, and approval."
              />
            </div>
          )}
        </div>
      </section>

      <EmployersFinalCTA />
    </>
  );
}