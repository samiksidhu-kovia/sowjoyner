import React from "react";

const values = [
  { title: "Integrity", desc: "We do what is right." },
  { title: "Compassion", desc: "We care deeply." },
  { title: "Empowerment", desc: "We help people grow." },
  { title: "Partnership", desc: "We go further together." },
  { title: "Purpose", desc: "We create lasting impact." },
];

export default function Values() {
  return (
    <section className="bg-sba-forest text-white">
      <div className="sba-container py-10 md:py-12 px-4">
        <div className="text-center mb-7">
          <p className="text-xs font-body font-semibold uppercase tracking-widest text-sba-gold mb-2">Our Values</p>
          <h2 className="font-heading text-2xl md:text-3xl font-bold">What Guides Us</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-px bg-sba-gold/15 rounded-xl overflow-hidden">
          {values.map((v) => (
            <div key={v.title} className="bg-sba-forest px-5 py-6 text-center">
              <h4 className="font-heading text-lg font-bold text-sba-gold mb-1.5">{v.title}</h4>
              <p className="text-[13px] text-white/70 font-body leading-snug">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}