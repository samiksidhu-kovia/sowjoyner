import React from "react";

const items = [
  "Transitional Housing",
  "Medical Professionals",
  "Traveling Workers",
  "Workforce Placement",
  "Independent Contractors",
  "Employer Staffing",
  "Community Support",
  "Business Partnerships",
  "Entrepreneurship Pathways",
  "Transportation Resources",
  "Food & Wellness Support",
  "YMI Ecosystem",
  "Housing • Opportunity • Community",
  "Move Forward With Purpose",
];

export default function PathwayMarquee() {
  const loop = [...items, ...items];

  return (
    <section className="bg-sba-navy overflow-hidden sba-marquee-section">
      <div className="sba-marquee-track">
        {loop.map((item, i) => (
          <React.Fragment key={i}>
            <span className="sba-marquee-text">{item}</span>
            <span className="sba-marquee-dot" />
          </React.Fragment>
        ))}
      </div>
    </section>
  );
}