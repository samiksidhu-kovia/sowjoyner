import React from "react";
import { Stethoscope, Plane, Footprints, MapPin, Heart, UserCheck, BookOpen } from "lucide-react";

const groups = [
  { icon: Stethoscope, title: "Medical Professionals", desc: "On temporary assignment" },
  { icon: Plane, title: "Traveling Workers", desc: "Short-term work away from home" },
  { icon: Footprints, title: "Sojourners", desc: "In a season of transition" },
  { icon: MapPin, title: "Relocating for Work", desc: "Individuals moving for a new role" },
  { icon: Heart, title: "Families in Transition", desc: "Temporary housing needs" },
  { icon: UserCheck, title: "Referral-Based Guests", desc: "Approved referrals" },
  { icon: BookOpen, title: "Ministry-Connected", desc: "Participants and partners" },
];

export default function HousingWhoServes() {
  return (
    <section id="who-serves" className="bg-sba-cream px-4 py-14 md:py-20">
      <div className="sba-container">
        <div className="max-w-2xl mb-8 md:mb-10">
          <p className="sba-label">Eligibility</p>
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-sba-navy mb-2">Who Housing May Serve</h2>
          <div className="sba-gold-line mb-4" />
          <p className="text-base text-sba-charcoal/70 font-body leading-relaxed">
            SBA may support approved participants who need short-term housing during work, relocation, ministry, family, or temporary transition.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {groups.map((g) => (
            <div
              key={g.title}
              className="group bg-white rounded-xl border border-sba-cream p-5 flex items-start gap-3.5 transition-all duration-200 hover:border-sba-gold hover:shadow-[0_8px_20px_rgba(0,0,0,0.06)] hover:-translate-y-0.5"
            >
              <div className="w-10 h-10 rounded-lg bg-sba-sage/15 flex items-center justify-center flex-shrink-0 transition-colors group-hover:bg-sba-gold/15">
                <g.icon size={18} className="text-sba-forest transition-colors group-hover:text-sba-gold" strokeWidth={1.5} />
              </div>
              <div>
                <h4 className="font-heading text-[15px] font-bold text-sba-navy leading-tight">{g.title}</h4>
                <p className="text-[12.5px] text-sba-charcoal/55 font-body mt-0.5">{g.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}