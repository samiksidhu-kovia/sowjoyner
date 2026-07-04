import React, { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";

export default function MultiStepForm({
  steps,
  onSubmit,
  submitLabel = "Submit",
  loading = false,
  disclaimer = null,
}) {
  const [step, setStep] = useState(0);
  const formRef = useRef(null);
  const total = steps.length;
  const isLast = step === total - 1;

  const next = () => {
    if (formRef.current && !formRef.current.reportValidity()) return;
    setStep((s) => Math.min(s + 1, total - 1));
  };
  const back = () => setStep((s) => Math.max(s - 1, 0));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formRef.current && !formRef.current.reportValidity()) return;
    onSubmit();
  };

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="max-w-2xl mx-auto">
      {/* Progress indicator */}
      <div className="flex items-start mb-8">
        {steps.map((s, i) => (
          <React.Fragment key={i}>
            <div className="flex flex-col items-center w-16 sm:w-24">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-body font-bold border-2 transition-colors ${
                  i <= step
                    ? "bg-sba-forest border-sba-forest text-white"
                    : "bg-white border-sba-cream text-sba-charcoal/40"
                }`}
              >
                {i < step ? <Check size={14} strokeWidth={3} /> : i + 1}
              </div>
              <span
                className={`mt-1.5 text-[10px] font-body font-semibold text-center leading-tight ${
                  i === step ? "text-sba-forest" : "text-sba-charcoal/40"
                }`}
              >
                {s.title}
              </span>
            </div>
            {i < total - 1 && (
              <div className={`flex-1 h-0.5 mt-[15px] mx-1 ${i < step ? "bg-sba-forest" : "bg-sba-cream"}`} />
            )}
          </React.Fragment>
        ))}
      </div>

      {/* Current step */}
      <div className="space-y-5 min-h-[160px]">{steps[step].content}</div>

      {/* Navigation */}
      <div className="flex items-center justify-between gap-3 mt-7">
        {step > 0 ? (
          <button type="button" onClick={back} className="btn-sba-outline">
            <ArrowLeft size={14} className="inline mr-1.5" /> Back
          </button>
        ) : (
          <span />
        )}
        {!isLast ? (
          <button type="button" onClick={next} className="btn-sba-primary">
            Continue <ArrowRight size={14} className="inline ml-1.5" />
          </button>
        ) : (
          <button type="submit" disabled={loading} className="btn-sba-primary">
            {loading ? "Submitting..." : submitLabel}
          </button>
        )}
      </div>

      {isLast && disclaimer && (
        <p className="mt-5 text-xs text-sba-charcoal/40 font-body text-center italic">{disclaimer}</p>
      )}
    </form>
  );
}