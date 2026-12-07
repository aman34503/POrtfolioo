import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ProjectsData } from "../../data/SiteData";
import "./SelectedWork.css";

const TABS = [
  { id: "full-time", label: "full-time" },
  { id: "internship", label: "internship" },
];

const SelectedWork = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("full-time");

  const filteredExperience = ProjectsData.filter(
    (item) => item.category === activeTab
  );

  // Open newest item in the active tab by default for discoverability
  const [expandedId, setExpandedId] = useState(
    () => ProjectsData.find((item) => item.category === "full-time")?.id ?? null
  );

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    const firstItem = ProjectsData.find((item) => item.category === tabId);
    setExpandedId(firstItem ? firstItem.id : null);
  };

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
        <div className="work-header-row">
          <h2 className="section-heading" id="work-heading">professional experience</h2>

          <div
            className="work-tabs-bar"
            role="tablist"
            aria-label="Filter experience by type"
          >
            {TABS.map((tab) => {
              const count = ProjectsData.filter(
                (item) => item.category === tab.id
              ).length;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  id={`exp-tab-${tab.id}`}
                  aria-selected={isActive}
                  aria-controls={`exp-panel-${tab.id}`}
                  className={`work-tab-btn ${isActive ? "active" : ""}`}
                  onClick={() => handleTabChange(tab.id)}
                >
                  {tab.label} ({count})
                </button>
              );
            })}
          </div>
        </div>

        <div
          className="work-list"
          role="tabpanel"
          id={`exp-panel-${activeTab}`}
          aria-labelledby={`exp-tab-${activeTab}`}
        >
          {filteredExperience.map((project) => (
            <article
              key={project.id}
              className={`work-row ${expandedId === project.id ? "work-row--expanded" : ""}`}
            >
              <button
                type="button"
                className="work-row-header"
                onClick={() => toggleExpand(project.id)}
                aria-expanded={expandedId === project.id}
                aria-controls={`work-detail-${project.id}`}
              >
                <span className="work-year">
                  {project.year}
                  {project.duration && (
                    <span className="work-duration"> · {project.duration}</span>
                  )}
                </span>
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
