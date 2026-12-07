import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ProjectsData } from "../../data/SiteData";
import "./SelectedWork.css";

const SelectedWork = () => {
  const navigate = useNavigate();
  // Open newest item by default for discoverability
  const [expandedId, setExpandedId] = useState(ProjectsData[0]?.id || 1);

  const toggleExpand = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const handleCaseStudyClick = (e, project) => {
    e.stopPropagation();
    if (project.caseStudyUrl) {
      if (project.caseStudyUrl.startsWith("#")) {
        const targetElement = document.querySelector(project.caseStudyUrl);
        if (targetElement) {
          targetElement.scrollIntoView({ behavior: "smooth" });
        }
        window.location.hash = project.caseStudyUrl;
      } else {
        window.location.href = project.caseStudyUrl;
      }
    } else if (project.slug) {
      navigate(`/work/${project.slug}`);
    }
  };

  return (
    <section className="section selected-work" id="work" aria-labelledby="work-heading">
      <div className="page-inner">
        <span className="section-number">03</span>
        <h2 className="section-heading" id="work-heading">professional experience</h2>

        <div className="work-list" role="list">
          {ProjectsData.map((project) => (
            <article
              key={project.id}
              className={`work-row ${expandedId === project.id ? "work-row--expanded" : ""}`}
              role="listitem"
            >
              <button
                type="button"
                className="work-row-header"
                onClick={() => toggleExpand(project.id)}
                aria-expanded={expandedId === project.id}
                aria-controls={`work-detail-${project.id}`}
              >
                <span className="work-year">{project.year}</span>
                <span className="work-project">
                  {project.project}
                  {project.hasCaseStudy && (
                    <span
                      className="work-cs-pill"
                      role="link"
                      tabIndex={0}
                      title={project.slug ? "Detailed case study available" : "View related projects"}
                      onClick={(e) => handleCaseStudyClick(e, project)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          handleCaseStudyClick(e, project);
                        }
                      }}
                    >
                      case study
                    </span>
                  )}
                </span>
                <span className="work-roles">
                  {project.roles.join(" · ")}
                </span>
                <span className="work-arrow" aria-hidden="true">
                  {expandedId === project.id ? "−" : "+"}
                </span>
              </button>

              {expandedId === project.id && (
                <div className="work-detail" id={`work-detail-${project.id}`}>
                  <p className="work-description">{project.description}</p>
                  
                  {project.highlights && project.highlights.length > 0 && (
                    <ul className="work-highlights">
                      {project.highlights.map((h, i) => (
                        <li key={i} className="work-highlight-bullet">
                          {h}
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="work-stack">
                    <span className="work-stack-label">stack:</span>
                    {project.stack.join(" · ")}
                  </div>
                  
                  <div className="work-links-row">
                    {project.caseStudyUrl ? (
                      <a
                        href={project.caseStudyUrl}
                        className="work-case-study-btn"
                        onClick={(e) => {
                          if (project.caseStudyUrl.startsWith("#")) {
                            e.preventDefault();
                            const target = document.querySelector(project.caseStudyUrl);
                            if (target) {
                              target.scrollIntoView({ behavior: "smooth" });
                            }
                            window.location.hash = project.caseStudyUrl;
                          }
                        }}
                      >
                        view projects →
                      </a>
                    ) : project.slug ? (
                      <Link to={`/work/${project.slug}`} className="work-case-study-btn">
                        read case study →
                      </Link>
                    ) : null}
                    {project.link && (
                      <a href={project.link} target="_blank" rel="noopener noreferrer" className="work-ext-link">
                        live ↗
                      </a>
                    )}
                    {project.github && (
                      <a href={project.github} target="_blank" rel="noopener noreferrer" className="work-ext-link">
                        github ↗
                      </a>
                    )}
                  </div>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SelectedWork;
