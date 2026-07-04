import React from "react";
import { Link } from "react-router-dom";
import PageHero from "@/components/shared/PageHero";
import { User, Building2, Wrench, GraduationCap, FileUp, ClipboardList } from "lucide-react";

const features = [
  { icon: User, title: "Worker Dashboard", desc: "Track applications, manage your profile, and view opportunities." },
  { icon: Building2, title: "Employer Dashboard", desc: "Manage staffing requests, review candidates, and build workforce partnerships." },
  { icon: Wrench, title: "Contractor Marketplace", desc: "Showcase services, manage projects, and connect with clients." },
  { icon: GraduationCap, title: "Training Center", desc: "Access courses, certifications, and skill-building resources." },
  { icon: FileUp, title: "Document Upload", desc: "Securely upload and manage important documents and credentials." },
  { icon: ClipboardList, title: "Application Tracking", desc: "Monitor the status of your housing, employment, or partnership applications." },
];

export default function Portal() {
  return (
    <>
      <PageHero
        label="Member Portal"
        headline="Member Portal Coming Soon"
        subheadline="SBA is building a secure member experience where individuals, contractors, employers, and partners will be able to manage profiles, applications, opportunities, documents, resources, and updates."
      />

      <section className="bg-white">
        <div className="sba-container sba-section">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {features.map((f) => (
              <div key={f.title} className="sba-card text-center py-8">
                <div className="w-12 h-12 rounded-2xl bg-sba-sage/15 flex items-center justify-center mx-auto mb-4">
                  <f.icon size={22} className="text-sba-forest" strokeWidth={1.5} />
                </div>
                <h4 className="font-heading text-lg font-bold text-sba-navy mb-2">{f.title}</h4>
                <p className="text-sm text-sba-charcoal/60 font-body">{f.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/contact" className="btn-sba-primary">Contact SBA</Link>
          </div>
        </div>
      </section>
    </>
  );
}