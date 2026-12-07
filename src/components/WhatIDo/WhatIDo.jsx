import React from "react";
import { ServicesData } from "../../data/SiteData";
import "./WhatIDo.css";

const WhatIDo = () => {
  return (
    <section className="section what-i-do" id="what-i-do" aria-labelledby="what-i-do-heading">
      <div className="page-inner">
        <div className="what-i-do-header">
          <span className="section-number">02</span>
          <h2 className="section-heading" id="what-i-do-heading">what i do</h2>
        </div>

        <ol className="services-grid">
          {ServicesData.map((service) => (
            <li key={service.id} className="service-card">
              <div className="service-head">
                <span className="service-num">
                  {String(service.id).padStart(2, "0")}
                </span>
                <span className="service-title">{service.title}</span>
              </div>
              <p className="service-desc">{service.description}</p>
              <span className="service-tools">
                {service.tools.join(" · ")}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default WhatIDo;
