"use client";

import { useState } from "react";
import { useMediaViewer } from "./MediaContext";

const FILTERS = [
  { id: "all", label: "All projects" },
  { id: "ai", label: "AI & Automation" },
  { id: "fullstack", label: "Full Stack & Web" },
];

/**
 * Filterable experience and project showcase with featured architecture flow
 * and direct demo/workflow modal triggers.
 */
export default function WorkShowcase({ experience }) {
  const [filter, setFilter] = useState("all");
  const { openMedia } = useMediaViewer();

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

              {project.mediaLinks?.length ? (
                <div className="proj-media-links">
                  {project.mediaLinks.map((media) => (
                    <button
                      key={media.id}
                      type="button"
                      className="proj-media-btn"
                      onClick={() => openMedia(media.id)}
                    >
                      {media.kind === "video" ? (
                        <svg
                          width="13"
                          height="13"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          aria-hidden="true"
                        >
                          <path d="M8 5.14v14l11-7-11-7z" />
                        </svg>
                      ) : (
                        <svg
                          width="13"
                          height="13"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <rect
                            width="18"
                            height="18"
                            x="3"
                            y="3"
                            rx="2"
                            ry="2"
                          />
                          <circle cx="9" cy="9" r="2" />
                          <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
                        </svg>
                      )}
                      <span>{media.label}</span>
                    </button>
                  ))}
                </div>
              ) : null}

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
