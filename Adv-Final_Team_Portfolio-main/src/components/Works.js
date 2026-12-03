"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { members } from "@/data/team";
import { workCategories, works, worksIntro } from "@/data/works";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import MemberDialog from "./MemberDialog";
import WorkDialog from "./WorkDialog";

export default function Works() {
  const ref = useRef(null);
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeLeadId, setActiveLeadId] = useState("");
  const [selectedWork, setSelectedWork] = useState(null);
  const [selectedMember, setSelectedMember] = useState(null);
  useScrollReveal(ref);

  useEffect(() => {
    const handleWorksFilter = (event) => {
      setActiveLeadId(event.detail.leadId);
      setActiveCategory("All");
    };

    window.addEventListener("quatro:works-filter", handleWorksFilter);
    return () => window.removeEventListener("quatro:works-filter", handleWorksFilter);
  }, []);

  const matchesWork = (item) => (
    (activeCategory === "All" || item.category === activeCategory) &&
    (!activeLeadId || item.leadId === activeLeadId)
  );
  const filteredWorks = works.filter((item) => (
    matchesWork(item)
  ));

  const openLeadProfile = (leadId) => {
    const found = members.find((m) => m.id === leadId);
    if (found) setSelectedMember(found);
  };

  return (
    <section
      id="works"
      className="works-section section"
      aria-labelledby="works-title"
      ref={ref}
    >
      <div className="hs-grid-bg" aria-hidden="true" />
      <div className="container">
        <div className="works-top" data-reveal>
          <div className="works-heading-block">
            <span className="section-eyebrow">{worksIntro.eyebrow}</span>
            <h2 className="works-heading" id="works-title">{worksIntro.title}</h2>
          </div>

          <div className="works-filters" role="tablist" aria-label="Filter works by category">
            {workCategories.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                className={`works-filter-btn ${activeCategory === category ? "is-active" : ""}`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
            <label className="works-owner-filter">
              <span>BY</span>
              <select
                aria-label="Filter works by creator"
                value={activeLeadId}
                onChange={(event) => {
                  setActiveLeadId(event.target.value);
                  setActiveCategory("All");
                }}
              >
                <option value="">All Creators</option>
                {members.map((member) => (
                  <option key={member.id} value={member.id}>{member.name}</option>
                ))}
              </select>
            </label>
          </div>
        </div>

        <ul className="works-grid">
          {works.map((work) => {
            const isFilteredOut = !matchesWork(work);

            return (
              <li
                key={work.id}
                className={`work-card ${isFilteredOut ? "is-filtered-out" : ""}`}
                aria-hidden={isFilteredOut}
                onClick={(event) => {
                  if (!event.target.closest("button")) setSelectedWork(work);
                }}
                onKeyDown={(event) => {
                  if (event.target === event.currentTarget && (event.key === "Enter" || event.key === " ")) {
                    event.preventDefault();
                    setSelectedWork(work);
                  }
                }}
                tabIndex={isFilteredOut ? -1 : 0}
                role="button"
                aria-label={`Open ${work.title} case study`}
              >
                <div
                  className={`work-card-banner ${work.thumbnail ? "has-thumbnail" : ""}`}
                  style={{ background: work.gradient }}
                >
                  {work.thumbnail && (
                    <>
                      <Image
                        src={work.thumbnail}
                        alt=""
                        fill
                        sizes="(max-width: 760px) 90vw, 33vw"
                        className={`work-card-thumbnail ${work.thumbnailFit === "contain" ? "is-contained" : ""}`}
                      />
                      <div className="work-card-thumbnail-overlay" aria-hidden="true" />
                    </>
                  )}
                  {!work.thumbnail && work.images?.length > 0 && (
                    <div className="work-card-image-grid" aria-label={`${work.title} preview`}>
                      {work.images.slice(0, 3).map((image, imageIndex) => (
                        <Image
                          key={image}
                          src={image}
                          alt=""
                          fill
                          sizes="(max-width: 760px) 28vw, 160px"
                          className={`work-card-image work-card-image-${imageIndex + 1}`}
                        />
                      ))}
                    </div>
                  )}
                  <div className="work-card-badges">
                    <span className="work-pill">{work.category}</span>
                    <span className="work-pill is-subtle">{work.badge}</span>
                  </div>
                  <div className="work-card-tags">
                    {work.tags.map((tag) => (
                      <span key={tag} className="work-tag">{tag}</span>
                    ))}
                  </div>
                </div>

                <div className="work-card-body">
                  <h3 className="work-card-title">{work.title}</h3>
                  <p className="work-card-desc">{work.description}</p>

                  <div className="work-card-footer">
                    <span className="work-lead">
                      Lead:{" "}
                      <button
                        type="button"
                        className="work-lead-link"
                        onClick={() => openLeadProfile(work.leadId)}
                      >
                        {work.leadName}
                      </button>
                    </span>
                    <button
                      type="button"
                      className="work-inspect-btn"
                      onClick={() => setSelectedWork(work)}
                    >
                      <span>Inspect</span>
                      <span aria-hidden="true">↗</span>
                    </button>
                  </div>
                </div>
              </li>
            );
          })}
          {filteredWorks.length === 0 && (
            <li className="works-empty-state" role="status">
              No projects match these filters. Try another category or creator.
            </li>
          )}
        </ul>
      </div>

      {selectedWork !== null && (
        <WorkDialog
          work={selectedWork}
          onClose={() => setSelectedWork(null)}
          onOpenLead={openLeadProfile}
        />
      )}

      {selectedMember !== null && (
        <MemberDialog
          member={selectedMember}
          onClose={() => setSelectedMember(null)}
          onSelectMember={(next) => setSelectedMember(next)}
        />
      )}
    </section>
  );
}
