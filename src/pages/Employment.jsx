import React, { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import FormSuccess from "@/components/shared/FormSuccess";
import MultiStepForm from "@/components/shared/MultiStepForm";
import EmploymentHero from "@/components/employment/EmploymentHero";
import EmploymentPathwayStrip from "@/components/employment/EmploymentPathwayStrip";
import EmploymentCategories from "@/components/employment/EmploymentCategories";
import EmploymentOpportunityTypes from "@/components/employment/EmploymentOpportunityTypes";
import EmploymentWhatHappens from "@/components/employment/EmploymentWhatHappens";
import EmploymentFinalCTA from "@/components/employment/EmploymentFinalCTA";
import { Briefcase, Search, MapPin, X } from "lucide-react";

const workTypes = ["Full-Time", "Part-Time", "Contract", "Temporary", "Remote", "Seasonal"];
const categoryNames = [
  "Administrative & Office", "Customer Service", "Sales & Marketing", "Insurance Professionals",
  "Logistics & Transportation", "Warehouse", "Hospitality", "Skilled Trades",
  "Healthcare Support", "Remote Professionals", "Seasonal Labor",
];

function Field({ label, children }) {
  return (
    <div>
      <label className="block text-[12px] font-body font-semibold text-sba-charcoal/70 mb-1.5">{label}</label>
      {children}
    </div>
  );
}

export default function Employment() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ keyword: "", category: "", work_type: "" });
  const [workerForm, setWorkerForm] = useState({
    full_name: "", email: "", phone: "", city_state: "",
    desired_category: "", work_type_preference: "", skills_experience: "",
    certifications: "", availability: "",
  });
  const [workerSubmitted, setWorkerSubmitted] = useState(false);
  const [workerLoading, setWorkerLoading] = useState(false);
  const [applyJob, setApplyJob] = useState(null);
  const [jobAppForm, setJobAppForm] = useState({ full_name: "", email: "", phone: "", experience_summary: "", availability: "" });
  const [jobAppSubmitted, setJobAppSubmitted] = useState(false);

  useEffect(() => {
    const load = async () => {
      const data = await base44.entities.JobPosting.filter({ status: "active" });
      setJobs(data);
      setLoading(false);
    };
    load();
  }, []);

  const filtered = jobs.filter((j) => {
    if (filters.keyword && !j.title.toLowerCase().includes(filters.keyword.toLowerCase()) && !(j.description || "").toLowerCase().includes(filters.keyword.toLowerCase())) return false;
    if (filters.category && j.category !== filters.category) return false;
    if (filters.work_type && j.work_type !== filters.work_type) return false;
    return true;
  });

  const submitWorker = async () => {
    setWorkerLoading(true);
    await base44.entities.WorkerProfile.create(workerForm);
    setWorkerLoading(false);
    setWorkerSubmitted(true);
  };

  const submitJobApp = async (e) => {
    e.preventDefault();
    await base44.entities.JobApplication.create({ ...jobAppForm, job_title: applyJob.title, job_id: applyJob.id });
    setJobAppSubmitted(true);
  };

  return (
    <>
      <EmploymentHero />
      <EmploymentPathwayStrip />
      <EmploymentCategories onSelect={(label) => setFilters((p) => ({ ...p, category: label }))} />
      <EmploymentOpportunityTypes />

      {/* Job Board */}
      <section id="opportunities" className="bg-white px-4 py-14 md:py-20">
        <div className="sba-container">
          <div className="max-w-2xl mb-8 md:mb-10">
            <p className="sba-label">Current Opportunities</p>
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-sba-navy mb-2">Current Opportunities</h2>
            <div className="sba-gold-line mb-4" />
            <p className="text-base text-sba-charcoal/70 font-body leading-relaxed">
              Browse sample opportunity pathways and submit your profile for review.
            </p>
          </div>

          {/* Filter panel */}
          <div className="bg-white rounded-2xl border border-sba-cream p-4 md:p-5 shadow-[0_1px_4px_rgba(0,0,0,0.04)] mb-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-[12px] font-body font-semibold text-sba-charcoal/70 mb-1.5">Keyword</label>
                <div className="relative">
                  <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-sba-charcoal/40" />
                  <input type="text" placeholder="Search by keyword..." value={filters.keyword} onChange={(e) => setFilters((p) => ({ ...p, keyword: e.target.value }))} className="sba-input !py-3 pl-9" />
                </div>
              </div>
              <div>
                <label className="block text-[12px] font-body font-semibold text-sba-charcoal/70 mb-1.5">Category</label>
                <select value={filters.category} onChange={(e) => setFilters((p) => ({ ...p, category: e.target.value }))} className="sba-input !py-3">
                  <option value="">All Categories</option>
                  {categoryNames.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-[12px] font-body font-semibold text-sba-charcoal/70 mb-1.5">Work Type</label>
                <select value={filters.work_type} onChange={(e) => setFilters((p) => ({ ...p, work_type: e.target.value }))} className="sba-input !py-3">
                  <option value="">All Work Types</option>
                  {workTypes.map((w) => <option key={w} value={w}>{w}</option>)}
                </select>
              </div>
            </div>
          </div>

          {/* Job list */}
          {loading ? (
            <div className="text-center py-12"><div className="w-8 h-8 border-4 border-sba-sage border-t-sba-forest rounded-full animate-spin mx-auto" /></div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-12 bg-sba-cream rounded-2xl border border-sba-cream">
              <Briefcase size={32} className="text-sba-charcoal/20 mx-auto mb-3" />
              <p className="text-sba-charcoal/50 font-body">No positions match your current filters. Check back soon for new opportunities.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {filtered.map((job) => (
                <div key={job.id} className="group bg-white rounded-2xl border border-sba-cream p-6 flex flex-col transition-all duration-200 hover:border-sba-gold hover:shadow-[0_10px_24px_rgba(0,0,0,0.07)] hover:-translate-y-1">
                  <h4 className="font-heading text-lg font-bold text-sba-navy mb-3">{job.title}</h4>
                  <div className="flex flex-wrap gap-2 mb-3">
                    <span className="text-xs font-body font-semibold bg-sba-sage/15 text-sba-forest px-2.5 py-1 rounded-md">{job.category}</span>
                    <span className="text-xs font-body font-semibold bg-sba-forest/10 text-sba-navy px-2.5 py-1 rounded-md">{job.work_type}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[13px] text-sba-charcoal/55 font-body mb-3">
                    <MapPin size={13} className="text-sba-gold" /> {job.location}
                  </div>
                  <p className="text-sm text-sba-charcoal/60 font-body leading-relaxed mb-5 flex-1">{job.description}</p>
                  <div className="flex items-center justify-between gap-3 mt-auto">
                    <span className="text-[11px] text-sba-charcoal/40 font-body italic">Subject to review</span>
                    <button onClick={() => { setApplyJob(job); setJobAppSubmitted(false); setJobAppForm({ full_name: "", email: "", phone: "", experience_summary: "", availability: "" }); }} className="btn-sba-primary text-sm">Apply</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Job Apply Modal */}
      {applyJob && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4" onClick={() => setApplyJob(null)}>
          <div className="bg-white rounded-2xl max-w-lg w-full p-7 md:p-8 max-h-[90vh] overflow-y-auto relative" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setApplyJob(null)} className="absolute top-4 right-4 text-sba-charcoal/40 hover:text-sba-charcoal/70 transition-colors" aria-label="Close">
              <X size={20} />
            </button>
            <h3 className="font-heading text-xl font-bold text-sba-navy mb-1 pr-8">Apply for {applyJob.title}</h3>
            <p className="text-sm text-sba-charcoal/50 font-body mb-6">{applyJob.location} • {applyJob.work_type}</p>
            {jobAppSubmitted ? <FormSuccess /> : (
              <form onSubmit={submitJobApp} className="space-y-4">
                <Field label="Full Name"><input required placeholder="Full Name" value={jobAppForm.full_name} onChange={(e) => setJobAppForm((p) => ({ ...p, full_name: e.target.value }))} className="sba-input !py-3.5" /></Field>
                <Field label="Email"><input required type="email" placeholder="Email" value={jobAppForm.email} onChange={(e) => setJobAppForm((p) => ({ ...p, email: e.target.value }))} className="sba-input !py-3.5" /></Field>
                <Field label="Phone"><input placeholder="Phone" value={jobAppForm.phone} onChange={(e) => setJobAppForm((p) => ({ ...p, phone: e.target.value }))} className="sba-input !py-3.5" /></Field>
                <Field label="Experience Summary"><textarea rows={3} placeholder="Experience Summary" value={jobAppForm.experience_summary} onChange={(e) => setJobAppForm((p) => ({ ...p, experience_summary: e.target.value }))} className="sba-input !py-3.5" /></Field>
                <Field label="Availability"><input placeholder="Availability" value={jobAppForm.availability} onChange={(e) => setJobAppForm((p) => ({ ...p, availability: e.target.value }))} className="sba-input !py-3.5" /></Field>
                <button type="submit" className="btn-sba-primary w-full">Submit Application</button>
              </form>
            )}
          </div>
        </div>
      )}

      <EmploymentWhatHappens />

      {/* Worker Profile Form */}
      <section id="worker-profile" className="bg-sba-cream px-4 py-14 md:py-20">
        <div className="sba-container">
          {/* Intro card */}
          <div className="max-w-2xl mx-auto mb-8 md:mb-10 text-center">
            <p className="sba-label">Create Your Profile</p>
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-sba-navy mb-3 leading-tight">
              Create Your Worker Profile
            </h2>
            <div className="sba-gold-line mx-auto mb-4" />
            <p className="text-base text-sba-charcoal/70 font-body leading-relaxed">
              Share your skills, experience, and availability so SBA can better understand your goals and connect you with appropriate workforce or contractor pathways.
            </p>
          </div>

          {workerSubmitted ? <FormSuccess /> : (
            <div className="max-w-2xl mx-auto bg-white rounded-2xl border border-sba-cream p-6 md:p-8 shadow-[0_2px_12px_rgba(0,0,0,0.05)]">
              <MultiStepForm
                steps={[
                  {
                    title: "Contact Info",
                    content: (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <Field label="Full Name"><input required placeholder="Full Name" value={workerForm.full_name} onChange={(e) => setWorkerForm((p) => ({ ...p, full_name: e.target.value }))} className="sba-input !py-3.5" /></Field>
                        <Field label="Email"><input required type="email" placeholder="Email" value={workerForm.email} onChange={(e) => setWorkerForm((p) => ({ ...p, email: e.target.value }))} className="sba-input !py-3.5" /></Field>
                        <Field label="Phone"><input required placeholder="Phone" value={workerForm.phone} onChange={(e) => setWorkerForm((p) => ({ ...p, phone: e.target.value }))} className="sba-input !py-3.5" /></Field>
                        <Field label="City / State"><input placeholder="City / State" value={workerForm.city_state} onChange={(e) => setWorkerForm((p) => ({ ...p, city_state: e.target.value }))} className="sba-input !py-3.5" /></Field>
                      </div>
                    ),
                  },
                  {
                    title: "Work Preferences",
                    content: (
                      <>
                        <Field label="Desired Work Category">
                          <select value={workerForm.desired_category} onChange={(e) => setWorkerForm((p) => ({ ...p, desired_category: e.target.value }))} className="sba-input !py-3.5">
                            <option value="">Desired Work Category</option>
                            {categoryNames.map((c) => <option key={c} value={c}>{c}</option>)}
                          </select>
                        </Field>
                        <Field label="Work Type Preference">
                          <select value={workerForm.work_type_preference} onChange={(e) => setWorkerForm((p) => ({ ...p, work_type_preference: e.target.value }))} className="sba-input !py-3.5">
                            <option value="">Work Type Preference</option>
                            {workTypes.map((w) => <option key={w} value={w}>{w}</option>)}
                          </select>
                        </Field>
                      </>
                    ),
                  },
                  {
                    title: "Skills & Availability",
                    content: (
                      <>
                        <Field label="Skills / Experience"><textarea rows={4} placeholder="Skills / Experience" value={workerForm.skills_experience} onChange={(e) => setWorkerForm((p) => ({ ...p, skills_experience: e.target.value }))} className="sba-input !py-3.5" /></Field>
                        <Field label="Certifications"><input placeholder="Certifications" value={workerForm.certifications} onChange={(e) => setWorkerForm((p) => ({ ...p, certifications: e.target.value }))} className="sba-input !py-3.5" /></Field>
                        <div className="border border-dashed border-sba-cream rounded-lg p-4 text-center">
                          <p className="text-xs text-sba-charcoal/50 font-body mb-1">Resume Upload (Optional)</p>
                          <p className="text-[11px] text-sba-charcoal/40 font-body italic">Placeholder for future file attachment support.</p>
                          <input type="file" disabled className="hidden" />
                        </div>
                        <Field label="Availability"><input placeholder="Availability" value={workerForm.availability} onChange={(e) => setWorkerForm((p) => ({ ...p, availability: e.target.value }))} className="sba-input !py-3.5" /></Field>
                      </>
                    ),
                  },
                ]}
                submitLabel="Submit Worker Profile"
                loading={workerLoading}
                onSubmit={submitWorker}
                disclaimer="Submitting a profile does not guarantee employment, placement, contractor work, or program approval. All opportunities are subject to eligibility, availability, employer needs, partner participation, review, and approval."
              />
            </div>
          )}
        </div>
      </section>

      <EmploymentFinalCTA />
    </>
  );
}