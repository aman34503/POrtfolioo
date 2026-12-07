import React, { useState, useEffect, useRef } from "react";
import { projects } from "../../data/projects";
import "./Projects.css";

const PAGE_SIZE = 4;

const Projects = () => {
  const sectionRef = useRef(null);
  const [filter, setFilter] = useState("featured"); // 'featured' | 'independent' | 'valiun' | 'all'
  const [currentPage, setCurrentPage] = useState(1);
  const [expandedIds, setExpandedIds] = useState({});

  // Sync with URL hash if navigated from Experience case study links
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash;
      if (hash === "#projects-freelance") {
        setFilter("independent");
        setCurrentPage(1);
      } else if (hash === "#projects-valiun") {
        setFilter("valiun");
        setCurrentPage(1);
      }
    };

    handleHash();
    window.addEventListener("hashchange", handleHash);
    return () => window.removeEventListener("hashchange", handleHash);
  }, []);

  const handleFilterChange = (nextFilter) => {
    setFilter(nextFilter);
    setCurrentPage(1);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    if (sectionRef.current) {
      const rect = sectionRef.current.getBoundingClientRect();
      if (rect.top < 0 || rect.top > window.innerHeight * 0.4) {
        sectionRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  const toggleExpand = (id) => {
    setExpandedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const filteredProjects = projects.filter((project) => {
    if (filter === "featured") {
      return project.featured;
    }
    if (filter === "independent") {
      return project.client === "independent";
    }
    if (filter === "valiun") {
      return project.client === "valiun ventures";
    }
    return true;
  });

  const totalItems = filteredProjects.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * PAGE_SIZE;
  const endIndex = Math.min(startIndex + PAGE_SIZE, totalItems);
  const paginatedProjects = filteredProjects.slice(startIndex, endIndex);

  const featuredCount = projects.filter((p) => p.featured).length;
  const independentCount = projects.filter((p) => p.client === "independent").length;
  const valiunCount = projects.filter((p) => p.client === "valiun ventures").length;

  return (
    <section
      ref={sectionRef}
      className="section projects-section"
      id="projects"
      aria-labelledby="projects-heading"
    >
      <div className="page-inner">
        <span className="section-number">04</span>

        <div className="projects-header-row">
          <div className="projects-title-wrap">
            <h2 className="section-heading" id="projects-heading">
              freelance projects
            </h2>
            <p className="projects-subheading">
              client systems, ai agents, and full-stack builds.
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
              aria-selected={filter === "featured"}
              className={`projects-filter-btn ${filter === "featured" ? "active" : ""}`}
              onClick={() => handleFilterChange("featured")}
            >
              featured ({featuredCount})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === "independent"}
              className={`projects-filter-btn ${filter === "independent" ? "active" : ""}`}
              onClick={() => handleFilterChange("independent")}
            >
              independent ({independentCount})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === "valiun"}
              className={`projects-filter-btn ${filter === "valiun" ? "active" : ""}`}
              onClick={() => handleFilterChange("valiun")}
            >
              valiun ventures ({valiunCount})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === "all"}
              className={`projects-filter-btn ${filter === "all" ? "active" : ""}`}
              onClick={() => handleFilterChange("all")}
            >
              all ({projects.length})
            </button>
          </div>
        </div>

        <div className="projects-grid" role="list">
          {paginatedProjects.map((project, idx) => {
            const isExpanded = !!expandedIds[project.id];
            const visibleStack = isExpanded ? project.stack : project.stack.slice(0, 4);
            const extraStackCount = project.stack.length - visibleStack.length;
            const itemNum = String(startIndex + idx + 1).padStart(2, "0");
            const leadHighlight = project.highlights?.[0];

            return (
              <article
                key={project.id}
                className={`project-card ${project.featured ? "project-card--featured" : ""} ${
                  isExpanded ? "project-card--expanded" : ""
                }`}
                role="listitem"
              >
                <div className="project-meta-row">
                  <span className="project-group-badge">
                    <span className="project-num">{itemNum}</span>
                    <span className="project-meta-sep">·</span>
                    <span>{project.client}</span>
                  </span>
                  {project.impact && (
                    <span
                      className={`project-impact-pill ${
                        project.featured ? "project-impact-pill--featured" : ""
                      }`}
                    >
                      {project.impact}
                    </span>
                  )}
                </div>

                <h3 className="project-title">{project.title}</h3>
                <p className="project-summary">{project.summary}</p>

                {leadHighlight && !isExpanded && (
                  <p className="project-lead-highlight">
                    <span className="project-lead-arrow" aria-hidden="true">↳</span>
                    <span>{leadHighlight}</span>
                  </p>
                )}

                {isExpanded && (
                  <div
                    className="project-expanded-details"
                    id={`project-detail-${project.id}`}
                  >
                    <ul className="project-details-list">
                      {project.details.map((detail, detailIdx) => (
                        <li key={detailIdx} className="project-detail-item">
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="project-card-footer">
                  <div className="project-stack">
                    <span className="project-stack-items">
                      {visibleStack.join(" · ")}
                      {extraStackCount > 0 && (
                        <span className="project-stack-more"> +{extraStackCount}</span>
                      )}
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
                    <span>{isExpanded ? "less" : "details"}</span>
                    <span className="project-expand-icon" aria-hidden="true">
                      {isExpanded ? "−" : "+"}
                    </span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {totalPages > 1 && (
          <nav className="projects-pagination" aria-label="Projects pagination">
            <span className="projects-page-status">
              showing {startIndex + 1}–{endIndex} of {totalItems}
            </span>

            <div className="projects-page-controls">
              <button
                type="button"
                className="projects-page-btn"
                onClick={() => handlePageChange(safePage - 1)}
                disabled={safePage === 1}
                aria-label="Previous projects page"
              >
                ← prev
              </button>

              <div className="projects-page-numbers">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                  <button
                    key={pageNum}
                    type="button"
                    className={`projects-page-num ${safePage === pageNum ? "active" : ""}`}
                    onClick={() => handlePageChange(pageNum)}
                    aria-current={safePage === pageNum ? "page" : undefined}
                    aria-label={`Page ${pageNum}`}
                  >
                    {String(pageNum).padStart(2, "0")}
                  </button>
                ))}
              </div>

              <button
                type="button"
                className="projects-page-btn"
                onClick={() => handlePageChange(safePage + 1)}
                disabled={safePage === totalPages}
                aria-label="Next projects page"
              >
                next →
              </button>
            </div>
          </nav>
        )}
      </div>
    </section>
  );
};

export default Projects;
