"use client";

import { useState } from "react";

const FILTERS = [
  { id: "all", label: "All projects" },
  { id: "ai", label: "AI & Automation" },
  { id: "fullstack", label: "Full Stack & Web" },
];

/**
 * Filterable experience and project showcase with featured architecture flow.
 */
export default function WorkShowcase({ experience }) {
  const [filter, setFilter] = useState("all");

  const visibleProjects =
    filter === "all"
      ? experience.projects
      : experience.projects.filter((project) => project.category === filter);

  return (
    <div>
      <div className="work-bar">
        <div className="job-head">
          <div className="job">
            <h3>{experience.company}</h3>
            <span className="job-period">{experience.period}</span>
          </div>
          <p className="role">{experience.role}</p>
        </div>

        <div className="filter-group" role="tablist" aria-label="Filter projects">
          {FILTERS.map((item) => {
            const count =
              item.id === "all"
                ? experience.projects.length
                : experience.projects.filter((p) => p.category === item.id)
                    .length;

            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={filter === item.id}
                className={`filter-pill${filter === item.id ? " is-active" : ""}`}
                onClick={() => setFilter(item.id)}
              >
                {item.label}
                <span className="filter-count">{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="pgrid">
        {visibleProjects.map((project, index) => {
          const isFeatured =
            filter === "all"
              ? index === 0
              : project.title === "Reception Agent and Sales Agent";

          return (
            <article
              key={project.title}
              className={`proj${isFeatured ? " proj-featured" : ""}`}
            >
              <div className="proj-top">
                <div>
                  <span className="proj-eyebrow">{project.categoryLabel}</span>
                  <h3>{project.title}</h3>
                </div>
                {isFeatured ? (
                  <span className="proj-badge">Featured</span>
                ) : null}
              </div>

              <div className={isFeatured ? "proj-featured-body" : undefined}>
                <ul className="bullets">
                  {project.bullets.map((bullet, bulletIndex) => (
                    <li key={bulletIndex}>{bullet}</li>
                  ))}
                </ul>

                {isFeatured ? (
                  <div
                    className="flow-card"
                    aria-label="Agent provisioning workflow"
                  >
                    <p className="flow-label">How it works</p>
                    <div className="flow-steps">
                      <div className="flow-step">
                        <span>01</span>
                        <strong>Knowledge Base</strong>
                        <small>Company info &amp; docs</small>
                      </div>
                      <div className="flow-arrow" aria-hidden="true">
                        ↓
                      </div>
                      <div className="flow-step">
                        <span>02</span>
                        <strong>Assign Phone Number</strong>
                        <small>Twilio / Vobiz / WhatsApp</small>
                      </div>
                      <div className="flow-arrow" aria-hidden="true">
                        ↓
                      </div>
                      <div className="flow-split">
                        <div className="flow-node">
                          <strong>Voice Call Agent</strong>
                          <small>Retell AI</small>
                        </div>
                        <div className="flow-node">
                          <strong>WhatsApp Bot</strong>
                          <small>Bookings &amp; Q&amp;A</small>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : null}
              </div>

              <ul className="tags">
                {project.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </div>
  );
}
