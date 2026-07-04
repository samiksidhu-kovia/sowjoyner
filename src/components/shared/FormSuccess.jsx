import React from "react";
import { CheckCircle } from "lucide-react";

export default function FormSuccess() {
  return (
    <div className="text-center py-12 px-6">
      <div className="w-16 h-16 rounded-full bg-sba-sage/20 flex items-center justify-center mx-auto mb-6">
        <CheckCircle size={32} className="text-sba-forest" />
      </div>
      <h3 className="font-heading text-2xl font-bold text-sba-navy mb-3">
        Thank You
      </h3>
      <p className="text-sba-charcoal/70 font-body max-w-md mx-auto">
        Your information has been received. A member of the SBA team will review your submission and follow up as appropriate.
      </p>
    </div>
  );
}