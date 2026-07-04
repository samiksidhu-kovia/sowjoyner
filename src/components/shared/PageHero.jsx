import React from "react";

export default function PageHero({ label, headline, subheadline, children }) {
  return (
    <section className="bg-sba-cream">
      <div className="sba-container sba-section text-center max-w-4xl mx-auto">
        {label && <p className="sba-label">{label}</p>}
        <h1 className="sba-heading text-sba-navy mb-6">{headline}</h1>
        {subheadline && (
          <p className="text-lg text-sba-charcoal/80 font-body leading-relaxed max-w-3xl mx-auto">
            {subheadline}
          </p>
        )}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}