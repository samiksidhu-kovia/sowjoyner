import React from "react";
import { Link } from "react-router-dom";

const pillars = [
  {
    title: "Transitional Housing",
    text: "Structured short-term housing for approved participants who need safe, stable, and dignified accommodations while transitioning into a new assignment, city, season, or opportunity.",
    cta: "Explore Housing",
    link: "/housing",
    image: "https://media.base44.com/images/public/6a49397f6372b969d8f60077/d259ddb90_generated_a9c3b7fa.png",
    imageFirst: true,
  },
  {
    title: "Workforce & Opportunity Placement",
    text: "Employment pathways, contractor opportunities, training resources, and business relationships throughout the YMI ecosystem and partner network.",
    cta: "Find Opportunities",
    link: "/employment",
    image: "https://media.base44.com/images/public/6a49397f6372b969d8f60077/0116b4316_generated_5df9b7bc.png",
    imageFirst: false,
  },
  {
    title: "Community Support",
    text: "Connections to transportation assistance, food support, wellness services, education, mentorship, partner programs, and other resources that help people move forward.",
    cta: "View Resources",
    link: "/resources",
    image: "https://media.base44.com/images/public/6a49397f6372b969d8f60077/f6da120d3_generated_569ef3e2.png",
    imageFirst: true,
  },
];

export default function CoreFocus() {
  return (
    <section className="bg-sba-cream/30">
      <div className="sba-container pt-20 md:pt-24 pb-12 md:pb-16 px-4" style={{ scrollMarginTop: 110 }}>
        <div className="mb-6">
          <p className="sba-label">Core Focus Areas</p>
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-sba-navy">
            Three Pillars of Support
          </h2>
        </div>

        <div className="space-y-4">
          {pillars.map((p, i) => (
            <div
              key={p.title}
              className="bg-white rounded-2xl border border-sba-cream overflow-hidden grid grid-cols-1 md:grid-cols-12 items-stretch"
            >
              {/* Image */}
              <div className={`md:col-span-5 sba-img-hover h-full ${p.imageFirst ? "md:order-1" : "md:order-2"}`}>
                <img src={p.image} alt={p.title} className="w-full h-full min-h-[220px] md:min-h-[260px] object-cover object-center" />
              </div>
              {/* Text */}
              <div className={`p-6 md:p-8 md:col-span-7 flex flex-col justify-center ${p.imageFirst ? "md:order-2" : "md:order-1"}`}>
                <span className="text-xs font-body font-semibold uppercase tracking-widest text-sba-gold mb-2 block">
                  0{i + 1}
                </span>
                <h3 className="font-heading text-xl md:text-2xl font-bold text-sba-navy mb-3">{p.title}</h3>
                <p className="text-sm md:text-[15px] text-sba-charcoal/70 font-body leading-relaxed mb-5">{p.text}</p>
                <Link to={p.link} className="btn-sba-outline text-sm inline-block w-full sm:w-auto sm:min-w-[190px] text-center">{p.cta}</Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}