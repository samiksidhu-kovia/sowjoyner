import React, { useState } from "react";
import { Link } from "react-router-dom";
import { base44 } from "@/api/base44Client";
import FormSuccess from "@/components/shared/FormSuccess";
import ContactHero from "@/components/contact/ContactHero";
import { Home, Briefcase, Users, Wrench, Handshake, Heart, HelpCircle, Calendar, ArrowRight } from "lucide-react";

const contactPaths = [
  { icon: Home, label: "I Need Housing", path: "/housing", reason: "Housing" },
  { icon: Briefcase, label: "I'm Looking for Work", path: "/employment", reason: "Employment" },
  { icon: Users, label: "I'm an Employer", path: "/employers", reason: "Employer Staffing" },
  { icon: Wrench, label: "I'm a Contractor", path: "/contractors", reason: "Contractor Registration" },
  { icon: Handshake, label: "I Want to Partner", path: "/partners", reason: "Partnership" },
  { icon: Heart, label: "I Need Community Support", path: "/resources", reason: "Community Resources" },
  { icon: HelpCircle, label: "General Question", path: null, reason: "General Question" },
];

const reasons = [
  "Housing", "Employment", "Employer Staffing", "Contractor Registration",
  "Partnership", "Community Resources", "General Question",
];

const pathwayNotes = [
  { label: "Housing", text: "Apply through the Housing page for transitional housing requests." },
  { label: "Workforce", text: "Use the Find Work page to submit a worker profile." },
  { label: "Employers", text: "Use the Employers page to request staffing support." },
  { label: "Contractors", text: "Use the Contractors page to create a contractor profile." },
  { label: "Partnerships", text: "Use the Partners page to submit a partnership inquiry." },
  { label: "Community Support", text: "Use the Community Support page to request available support pathways." },
];

function Field({ label, children }) {
  return (
    <div>
      <label className="block text-[12px] font-body font-semibold text-sba-charcoal/70 mb-1.5">{label}</label>
      {children}
    </div>
  );
}

export default function Contact() {
  const [form, setForm] = useState({ full_name: "", email: "", phone: "", reason_for_contact: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await base44.entities.ContactMessage.create(form);
    setLoading(false);
    setSubmitted(true);
  };

  const update = (field, value) => setForm((p) => ({ ...p, [field]: value }));

  const scrollToForm = (reason) => {
    update("reason_for_contact", reason);
    document.getElementById("send-message")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <ContactHero />

      {/* Choose Your Path — compact */}
      <section className="bg-sba-cream py-12 md:py-16 px-4" style={{ scrollMarginTop: "110px" }}>
        <div className="sba-container">
          <div className="mb-7">
            <p className="sba-label">How Can We Help?</p>
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-sba-navy mb-2">Choose Your Path</h2>
            <div className="sba-gold-line mb-4" />
            <p className="text-base text-sba-charcoal/70 font-body max-w-2xl">
              Select the option closest to your need, or send a general message below.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {contactPaths.map((c) => (
              c.path ? (
                <Link
                  key={c.label}
                  to={c.path}
                  className="group bg-white rounded-xl border border-sba-cream p-4 flex items-center gap-3 transition-all duration-200 hover:border-sba-gold hover:shadow-[0_6px_18px_rgba(0,0,0,0.06)] hover:-translate-y-1"
                >
                  <div className="w-9 h-9 rounded-lg bg-sba-sage/15 flex items-center justify-center flex-shrink-0 transition-colors group-hover:bg-sba-forest">
                    <c.icon size={16} className="text-sba-forest group-hover:text-white transition-colors" strokeWidth={1.5} />
                  </div>
                  <span className="text-[13.5px] font-body font-medium text-sba-navy leading-tight">{c.label}</span>
                </Link>
              ) : (
                <button
                  key={c.label}
                  onClick={() => scrollToForm(c.reason)}
                  className="group bg-white rounded-xl border border-sba-cream p-4 flex items-center gap-3 text-left transition-all duration-200 hover:border-sba-gold hover:shadow-[0_6px_18px_rgba(0,0,0,0.06)] hover:-translate-y-1"
                >
                  <div className="w-9 h-9 rounded-lg bg-sba-sage/15 flex items-center justify-center flex-shrink-0 transition-colors group-hover:bg-sba-forest">
                    <c.icon size={16} className="text-sba-forest group-hover:text-white transition-colors" strokeWidth={1.5} />
                  </div>
                  <span className="text-[13.5px] font-body font-medium text-sba-navy leading-tight">{c.label}</span>
                </button>
              )
            ))}
          </div>
        </div>
      </section>

      {/* Send a Message — split layout */}
      <section id="send-message" className="bg-white py-12 md:py-16 px-4" style={{ scrollMarginTop: "110px" }}>
        <div className="sba-container grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-10">
          {/* Form */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl border border-sba-cream p-6 md:p-7 shadow-[0_2px_12px_rgba(0,0,0,0.04)]">
              <p className="sba-label">Message Us</p>
              <h2 className="font-heading text-2xl font-bold text-sba-navy mb-2">Send a Message</h2>
              <div className="sba-gold-line mb-4" />
              <p className="text-sm text-sba-charcoal/65 font-body mb-6">
                Tell SBA what you need help with and the team will review your message.
              </p>
              {submitted ? <FormSuccess /> : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <Field label="Full Name">
                      <input required placeholder="Full Name" value={form.full_name} onChange={(e) => update("full_name", e.target.value)} className="sba-input !py-3.5" />
                    </Field>
                    <Field label="Email">
                      <input required type="email" placeholder="Email" value={form.email} onChange={(e) => update("email", e.target.value)} className="sba-input !py-3.5" />
                    </Field>
                    <Field label="Phone">
                      <input placeholder="Phone" value={form.phone} onChange={(e) => update("phone", e.target.value)} className="sba-input !py-3.5" />
                    </Field>
                    <Field label="Reason for Contact">
                      <select value={form.reason_for_contact} onChange={(e) => update("reason_for_contact", e.target.value)} className="sba-input !py-3.5">
                        <option value="">Reason for Contact</option>
                        {reasons.map((r) => <option key={r} value={r}>{r}</option>)}
                      </select>
                    </Field>
                  </div>
                  <Field label="Message">
                    <textarea required rows={4} placeholder="Your Message" value={form.message} onChange={(e) => update("message", e.target.value)} className="sba-input !py-3.5" />
                  </Field>
                  <button type="submit" disabled={loading} className="btn-sba-primary w-full flex items-center justify-center gap-2">
                    {loading ? "Sending..." : "Submit Message"} {!loading && <ArrowRight size={15} />}
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Contact Pathways card */}
          <div className="lg:col-span-2">
            <div className="bg-sba-cream rounded-2xl border border-sba-cream p-6 h-full">
              <h3 className="font-heading text-lg font-bold text-sba-navy mb-1.5">Contact Pathways</h3>
              <div className="sba-gold-line mb-5" />
              <ul className="space-y-4">
                {pathwayNotes.map((p) => (
                  <li key={p.label} className="border-l-2 border-sba-gold/40 pl-3.5">
                    <p className="font-body font-semibold text-[13.5px] text-sba-forest mb-0.5">{p.label}</p>
                    <p className="text-[12.5px] text-sba-charcoal/60 font-body leading-relaxed">{p.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Schedule — compact CTA */}
      <section id="schedule" className="bg-white pb-12 md:pb-16 px-4" style={{ scrollMarginTop: "110px" }}>
        <div className="sba-container max-w-3xl">
          <div className="relative bg-sba-cream rounded-2xl border border-sba-cream p-6 md:p-8 flex flex-col md:flex-row items-center gap-5 md:gap-6">
            <div className="absolute top-0 left-0 right-0 h-1 bg-sba-gold rounded-t-2xl" />
            <div className="w-12 h-12 rounded-xl bg-white border border-sba-cream flex items-center justify-center flex-shrink-0">
              <Calendar size={20} className="text-sba-gold" strokeWidth={1.5} />
            </div>
            <div className="flex-1 text-center md:text-left">
              <h3 className="font-heading text-xl font-bold text-sba-navy mb-1">Prefer to Talk?</h3>
              <p className="text-sm text-sba-charcoal/65 font-body leading-relaxed">
                Schedule a conversation with SBA about housing, employment, staffing, partnership, or community support.
              </p>
            </div>
            <a href="#send-message" className="btn-sba-secondary whitespace-nowrap">
              Schedule Appointment
            </a>
          </div>
        </div>
      </section>
    </>
  );
}