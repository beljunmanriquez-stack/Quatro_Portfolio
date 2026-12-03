"use client";

import { useEffect, useRef, useState } from "react";
import { services } from "@/data/services";
import { site } from "@/data/site";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function Contact() {
  const ref = useRef(null);
  const inquiryDialogRef = useRef(null);
  const copyBriefTimerRef = useRef(null);
  useScrollReveal(ref);

  const [form, setForm] = useState({
    name: "",
    email: "",
    service: services[0]?.title ?? "UI/UX & Web Design",
    customService: "",
    details: "",
  });
  const [copyState, setCopyState] = useState("idle");
  const [inquiry, setInquiry] = useState(null);

  useEffect(() => {
    if (inquiry && inquiryDialogRef.current && !inquiryDialogRef.current.open) {
      inquiryDialogRef.current.showModal();
    }
  }, [inquiry]);

  useEffect(() => () => clearTimeout(copyBriefTimerRef.current), []);

  const isOtherService = form.service === "Others";
  const resolvedService = isOtherService
    ? form.customService.trim() || "Custom Service"
    : form.service;

  const updateField = (field) => (e) => {
    const value = e.target.value;
    setForm((prev) => ({
      ...prev,
      [field]: value,
      ...(field === "service" && value !== "Others" ? { customService: "" } : {}),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const brief = {
      name: form.name.trim(),
      email: form.email.trim(),
      service: resolvedService,
      details: form.details.trim(),
    };
    const subject = `QUATRO Project Inquiry: ${brief.service}`;
    const body = [
      `Name: ${brief.name}`,
      `Email: ${brief.email}`,
      `Service needed: ${brief.service}`,
      "",
      "Project details:",
      brief.details,
    ].join("\n");
    setCopyState("idle");
    setInquiry({ ...brief, subject, body });
  };

  const handleCopyBrief = async () => {
    clearTimeout(copyBriefTimerRef.current);
    try {
      await navigator.clipboard.writeText(`${site.email}\n\n${inquiry.subject}\n\n${inquiry.body}`);
      setCopyState("copied");
      copyBriefTimerRef.current = setTimeout(() => setCopyState("idle"), 2000);
    } catch {
      setCopyState("error");
    }
  };

  const handleInquiryDialogClose = () => {
    clearTimeout(copyBriefTimerRef.current);
    setCopyState("idle");
    setInquiry(null);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopyState("copied");
    } catch {
      setCopyState("error");
    }
  };

  return (
    <section id="contact" className="contact-section section" aria-labelledby="contact-title" ref={ref}>
      <div className="hs-grid-bg" aria-hidden="true" />
      <div className="container contact-layout">
        <section className="contact-panel contact-info-panel" aria-labelledby="contact-title" data-reveal>
          <header className="contact-header">
            <span className="section-eyebrow">START A CONVERSATION</span>
            <h2 className="contact-heading" id="contact-title">Get in Touch</h2>
            <p className="contact-lead">
              Have a website, brand identity, or UI/UX project in mind? Send our team a brief and
              we&apos;ll respond within 24 hours.
            </p>
          </header>

          <div className="contact-availability">
            <span>{site.availability}</span>
          </div>

          <ul className="contact-info-list">
            <li className="contact-info-item">
              <span className="contact-info-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m3 7 9 6 9-6" />
                </svg>
              </span>
              <div className="contact-info-copy">
                <span className="contact-info-label">Email</span>
                <a className="contact-info-value" href={`mailto:${site.email}`}>{site.email}</a>
              </div>
              <button type="button" className="contact-copy-btn" onClick={copyEmail}>
                {copyState === "copied" ? "Copied" : "Copy"}
              </button>
            </li>
            <li className="contact-info-item">
              <span className="contact-info-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>
              </span>
              <div className="contact-info-copy">
                <span className="contact-info-label">Studio Location</span>
                <span className="contact-info-value">{site.school}</span>
                <span className="contact-info-detail">{site.location} · PHT</span>
              </div>
            </li>
            <li className="contact-info-item">
              <span className="contact-info-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7v5l3 2" />
                </svg>
              </span>
              <div className="contact-info-copy">
                <span className="contact-info-label">Turnaround</span>
                <span className="contact-info-value">{site.responseTime}</span>
                <span className="contact-info-detail">We&apos;ll be in touch after reviewing your brief.</span>
              </div>
            </li>
          </ul>

          {copyState !== "idle" && (
            <p className="contact-copy-status" role="status">
              {copyState === "copied"
                ? "Email address copied."
                : "Could not copy the email address. Please use the email link instead."}
            </p>
          )}

          <div className="contact-specialties">
            <h3 className="contact-info-label">QUATRO CORE SPECIALTIES</h3>
            <ul>
              {["UI/UX Design", "Next.js Dev", "Brand Identity", "Graphic Art"].map((specialty) => (
                <li key={specialty}>{specialty}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="contact-panel contact-form-panel" aria-labelledby="contact-form-title" data-reveal>
          <header className="contact-header">
            <span className="section-eyebrow">PROJECT INQUIRY</span>
            <h2 className="contact-heading" id="contact-form-title">Send a Brief</h2>
            <p className="contact-lead">
              Fill out the fields below and our quartet will review your project scope.
            </p>
          </header>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-row">
              <div className="contact-field">
                <label htmlFor="contact-name">YOUR NAME *</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  placeholder="e.g. Alex Reyes"
                  value={form.name}
                  onChange={updateField("name")}
                />
              </div>

              <div className="contact-field">
                <label htmlFor="contact-email">EMAIL ADDRESS *</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  placeholder="alex@company.com"
                  value={form.email}
                  onChange={updateField("email")}
                />
              </div>
            </div>

            <div className="contact-field">
              <label htmlFor="contact-service">SERVICE NEEDED</label>
              <div className="contact-select-wrap">
                <select
                  id="contact-service"
                  name="service"
                  value={form.service}
                  onChange={updateField("service")}
                >
                  {services.map((svc) => (
                    <option key={svc.id} value={svc.title}>
                      {svc.title}
                    </option>
                  ))}
                  <option value="Others">Others (Specify)</option>
                </select>
                <svg
                  className="contact-select-chevron"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </div>
            </div>

            {isOtherService && (
              <div className="contact-field contact-custom-field">
                <label htmlFor="contact-custom-service">SPECIFY SERVICE NEEDED</label>
                <input
                  id="contact-custom-service"
                  name="customService"
                  type="text"
                  required
                  placeholder="e.g. Motion Graphics, Video Editing, Consulting..."
                  value={form.customService}
                  onChange={updateField("customService")}
                />
              </div>
            )}

            <div className="contact-field">
              <label htmlFor="contact-details">PROJECT DETAILS *</label>
              <textarea
                id="contact-details"
                name="details"
                rows={4}
                required
                placeholder="Tell us about your timeline, goals, and deliverables..."
                value={form.details}
                onChange={updateField("details")}
              />
            </div>

            <div className="contact-actions">
              <button type="submit" className="contact-submit-btn">
                Send Inquiry
              </button>
            </div>

          </form>
        </section>
      </div>

      <dialog
        ref={inquiryDialogRef}
        className="contact-inquiry-dialog"
        aria-labelledby="contact-inquiry-title"
        aria-describedby="contact-inquiry-description"
        onClose={handleInquiryDialogClose}
        onCancel={(event) => {
          event.preventDefault();
          inquiryDialogRef.current?.close();
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.preventDefault();
            inquiryDialogRef.current?.close();
          }
        }}
        onClick={(event) => {
          if (event.target === inquiryDialogRef.current) {
            inquiryDialogRef.current.close();
          }
        }}
      >
        {inquiry && (
          <div className="contact-inquiry-content">
            <button
              type="button"
              className="contact-inquiry-close"
              aria-label="Close inquiry options"
              onClick={() => inquiryDialogRef.current?.close()}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>

            <div className="contact-inquiry-heading">
              <span className="contact-inquiry-icon" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M4 6h16v12H4z" />
                  <path d="m4 7 8 6 8-6" />
                </svg>
              </span>
              <div>
                <span className="contact-inquiry-eyebrow">PROJECT INQUIRY</span>
                <h2 id="contact-inquiry-title">Almost Done — Send Your Brief</h2>
              </div>
            </div>

            <p id="contact-inquiry-description" className="contact-inquiry-description">
              Choose how you&apos;d like to send your project inquiry to {site.email}.
            </p>

            <dl className="contact-inquiry-summary">
              <div>
                <dt>Name</dt>
                <dd>{inquiry.name}</dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd>{inquiry.email}</dd>
              </div>
              <div>
                <dt>Service</dt>
                <dd>{inquiry.service}</dd>
              </div>
              <div className="contact-inquiry-details">
                <dt>Project Details</dt>
                <dd>{inquiry.details}</dd>
              </div>
            </dl>

            <div className="contact-inquiry-actions">
              <a
                className="contact-inquiry-gmail"
                href={`https://mail.google.com/mail/?view=cm&to=${encodeURIComponent(site.email)}&su=${encodeURIComponent(inquiry.subject)}&body=${encodeURIComponent(inquiry.body)}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open in Gmail (Web)
              </a>
              <a
                className="contact-inquiry-secondary"
                href={`mailto:${site.email}?subject=${encodeURIComponent(inquiry.subject)}&body=${encodeURIComponent(inquiry.body)}`}
              >
                Open Default Mail App
              </a>
              <button
                type="button"
                className="contact-inquiry-secondary"
                onClick={handleCopyBrief}
              >
                {copyState === "copied" ? "Copied!" : "Copy Brief & Email"}
              </button>
            </div>

            {copyState === "error" && (
              <p className="contact-inquiry-copy-error" role="alert">
                Clipboard access failed. Please choose an email option or copy the brief manually.
              </p>
            )}
          </div>
        )}
      </dialog>
    </section>
  );
}
