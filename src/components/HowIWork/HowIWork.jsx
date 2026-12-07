import React from "react";
import "./HowIWork.css";

const steps = [
  { num: "01", label: "scope", note: "understand the problem" },
  { num: "02", label: "build", note: "clean architecture" },
  { num: "03", label: "ship", note: "fast & reliable" },
  { num: "04", label: "automate", note: "workflows & ai" },
  { num: "05", label: "maintain", note: "keep it running" },
];

const HowIWork = () => {
  return (
    <section className="section how-i-work" id="process" aria-labelledby="process-heading">
      <div className="page-inner">
        <span className="section-number">06</span>
        <div className="process-header-row">
          <h2 className="section-heading" id="process-heading">how i work</h2>
          <p className="process-aside">
            most projects don't need all five steps — when they do, you only need one person.
          </p>
        </div>

        <ol className="process-grid">
          {steps.map((step) => (
            <li key={step.label} className="process-cell">
              <div className="process-head">
                <span className="process-num">{step.num}</span>
                <span className="process-label">{step.label}</span>
              </div>
              <span className="process-note">{step.note}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default HowIWork;
