import React from "react";

const groups = [
  {
    title: "People in Transition",
    items: ["Families in temporary transition", "Individuals relocating for work", "Sojourners", "Approved referral-based guests"],
  },
  {
    title: "Working Professionals",
    items: ["Medical professionals on assignment", "Traveling workers", "Independent contractors", "Remote professionals"],
  },
  {
    title: "Organizations & Partners",
    items: ["Employers and businesses", "Entrepreneurs", "Ministry-connected participants", "Community partners"],
  },
];

export default function WhoWeServe() {
  return (
    <section className="bg-sba-cream">
      <div className="sba-container py-12 md:py-16 px-4">
        <div className="mb-6">
          <p className="sba-label">Who We Serve</p>
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-sba-navy mb-2">
            Serving People in Every Season of Transition
          </h2>
          <p className="text-sm md:text-base text-sba-charcoal/65 font-body leading-relaxed max-w-2xl">
            SBA supports people, professionals, organizations, and partners navigating temporary seasons of change.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Photo */}
          <div className="lg:col-span-5">
            <div className="sba-img-hover rounded-2xl overflow-hidden shadow-md">
              <img
                src="https://media.base44.com/images/public/6a49397f6372b969d8f60077/edcb4ddc6_generated_0fa52ab8.png"
                alt="A diverse community of families, professionals, and workers"
                className="w-full h-[300px] md:h-[380px] object-cover object-center"
              />
            </div>
          </div>

          {/* Grouped mini-panels */}
          <div className="lg:col-span-7 space-y-3">
            {groups.map((g) => (
              <div key={g.title} className="bg-white rounded-xl border border-sba-cream px-5 py-4">
                <div className="flex items-center gap-3 mb-3">
                  <span className="w-1 h-5 rounded-full bg-sba-gold" />
                  <h3 className="font-heading text-base font-bold text-sba-forest">{g.title}</h3>
                </div>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
                  {g.items.map((item) => (
                    <li key={item} className="flex items-center gap-2 pl-4">
                      <span className="w-1 h-1 rounded-full bg-sba-charcoal/30 flex-shrink-0" />
                      <span className="text-sm font-body text-sba-charcoal/70">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}