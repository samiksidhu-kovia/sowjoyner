import React from "react";
import { Link } from "react-router-dom";
import { Home, Briefcase, Mail } from "lucide-react";

const actions = [
  { label: "Housing", icon: Home, path: "/housing", color: "text-sba-forest" },
  { label: "Work", icon: Briefcase, path: "/employment", color: "text-sba-navy" },
  { label: "Contact", icon: Mail, path: "/contact", color: "text-sba-gold" },
];

export default function MobileActionBar() {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-sba-cream">
      <div className="grid grid-cols-3">
        {actions.map((a) => (
          <Link
            key={a.label}
            to={a.path}
            className="flex flex-col items-center justify-center gap-1 py-2.5 active:bg-sba-cream/60 transition-colors"
          >
            <a.icon size={18} className={a.color} strokeWidth={1.75} />
            <span className={`text-[11px] font-body font-semibold ${a.color}`}>{a.label}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}