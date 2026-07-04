import React from "react";

export default function SectionHeading({ label, title, subtitle, center = true }) {
  return (
    <div className={`mb-12 ${center ? "text-center" : ""}`}>
      {label && <p className="sba-label">{label}</p>}
      <h2 className="font-heading text-3xl md:text-4xl font-bold text-sba-navy mb-4">{title}</h2>
      <div className={`sba-gold-line mb-4 ${center ? "mx-auto" : ""}`} />
      {subtitle && (
        <p className={`text-base text-sba-charcoal/70 font-body leading-relaxed ${center ? "max-w-2xl mx-auto" : "max-w-2xl"}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}