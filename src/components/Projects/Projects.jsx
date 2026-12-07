import React, { useState, useEffect } from "react";
import { projects } from "../../data/projects";
import "./Projects.css";

const Projects = () => {
  const [filter, setFilter] = useState("all"); // 'all' | 'independent' | 'valiun' | 'featured'
  const [expandedIds, setExpandedIds] = useState({});

  // Sync with URL hash if navigated from Experience case study links
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash;
      if (hash === "#projects-freelance") {
        setFilter("independent");
      } else if (hash === "#projects-valiun") {
        setFilter("valiun");
      }
    };

    handleHash();
    window.addEventListener("hashchange", handleHash);
    return () => window.removeEventListener("hashchange", handleHash);
  }, []);

  const toggleExpand = (id) => {
    setExpandedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const filteredProjects = projects.filter((project) => {
    if (filter === "independent") {
      return project.client === "independent";
    }
    if (filter === "valiun") {
      return project.client === "valiun ventures";
    }
    if (filter === "featured") {
      return project.featured;
    }
    return true;
  });

  const independentCount = projects.filter((p) => p.client === "independent").length;
  const valiunCount = projects.filter((p) => p.client === "valiun ventures").length;
  const featuredCount = projects.filter((p) => p.featured).length;

  return (
    <section className="section projects-section" id="projects" aria-labelledby="projects-heading">
      <div className="page-inner">
        <span className="section-number">04</span>
        <div className="projects-header-block">
          <div className="projects-title-row">
            <h2 className="section-heading" id="projects-heading">
              freelance projects
            </h2>
            <p className="projects-subheading">
              client systems, autonomous agents, and enterprise tools built remotely.
            </p>
          </div>

          <div
            className="projects-filter-bar"
            role="tablist"
            aria-label="Filter projects by category"
          >
            <button
              type="button"
              role="tab"
              aria-selected={filter === "all"}
              className={`projects-filter-btn ${filter === "all" ? "active" : ""}`}
              onClick={() => setFilter("all")}
            >
              all ({projects.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === "independent"}
              className={`projects-filter-btn ${filter === "independent" ? "active" : ""}`}
              onClick={() => setFilter("independent")}
            >
              independent freelance ({independentCount})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === "valiun"}
              className={`projects-filter-btn ${filter === "valiun" ? "active" : ""}`}
              onClick={() => setFilter("valiun")}
            >
              valiun ventures ({valiunCount})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === "featured"}
              className={`projects-filter-btn ${filter === "featured" ? "active" : ""}`}
              onClick={() => setFilter("featured")}
            >
              featured ({featuredCount})
            </button>
          </div>
        </div>

        <div className="projects-grid" role="list">
          {filteredProjects.map((project) => {
            const isExpanded = !!expandedIds[project.id];
            return (
              <article
                key={project.id}
                className={`project-card ${isExpanded ? "project-card--expanded" : ""}`}
                role="listitem"
              >
                {/* Card Header */}
                <div className="project-card-header">
                  <div className="project-meta-row">
                    <span className="project-group-badge">
                      {project.group}
                    </span>
                    {project.featured && (
                      <span className="project-featured-pill">
                        featured
                      </span>
                    )}
                  </div>

                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-summary">{project.summary}</p>
                </div>

                {/* Highlights List (2-3 items) */}
                <div className="project-highlights">
                  <span className="project-highlights-label">key deliverables:</span>
                  <ul className="project-highlights-list">
                    {project.highlights.map((bullet, idx) => (
                      <li key={idx} className="project-highlight-item">
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Expandable Details Panel */}
                {isExpanded && (
                  <div
                    className="project-expanded-details"
                    id={`project-detail-${project.id}`}
                  >
                    <span className="project-expanded-label">all details:</span>
                    <ul className="project-details-list">
                      {project.details.map((detail, idx) => (
                        <li key={idx} className="project-detail-item">
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Card Footer: Stack & Toggle Button */}
                <div className="project-card-footer">
                  <div className="project-stack">
                    <span className="project-stack-label">stack:</span>
                    <span className="project-stack-items">
                      {project.stack.join(" · ")}
                    </span>
                  </div>

                  <button
                    type="button"
                    className="project-expand-btn"
                    onClick={() => toggleExpand(project.id)}
                    aria-expanded={isExpanded}
                    aria-controls={`project-detail-${project.id}`}
                    aria-label={`${isExpanded ? "Collapse" : "Expand"} details for ${project.title}`}
                  >
                    <span className="project-expand-text">
                      {isExpanded ? "less" : "more"}
                    </span>
                    <span className="project-expand-icon" aria-hidden="true">
                      {isExpanded ? "−" : "+"}
                    </span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;

