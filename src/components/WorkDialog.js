"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

export default function WorkDialog({ work, onClose, onOpenLead }) {
  const ref = useRef(null);
  const previewRef = useRef(null);
  const [previewImage, setPreviewImage] = useState(null);

  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  const closeOnBackdrop = (e) => {
    if (e.target === ref.current) ref.current.close();
  };

  const handleLeadClick = () => {
    ref.current?.close();
    onOpenLead?.(work.leadId);
  };

  const openPreview = (image) => {
    setPreviewImage(image);
  };

  useEffect(() => {
    if (previewImage && previewRef.current && !previewRef.current.open) {
      previewRef.current.showModal();
    }
  }, [previewImage]);

  const closePreview = () => {
    previewRef.current?.close();
  };

  return (
    <>
      <dialog
        ref={ref}
        className="work-dialog"
        aria-labelledby="work-dialog-title"
        onClose={onClose}
        onClick={closeOnBackdrop}
      >
        <div className="work-dialog-inner">
          <div className="work-dialog-top">
            <span className="work-dialog-category">{work.category}</span>
            <button
              type="button"
              className="work-dialog-close"
              aria-label="Close case study"
              onClick={() => ref.current?.close()}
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
          </div>

          <h3 id="work-dialog-title" className="work-dialog-title">
            {work.title}
          </h3>
          <p className="work-dialog-desc">{work.description}</p>

          {work.images?.length > 0 && (
            <div className="work-dialog-gallery" aria-label={`${work.title} design showcase`}>
              {work.images.map((image, index) => (
                <button
                  type="button"
                  className="work-dialog-gallery-item"
                  key={image}
                  onClick={() => openPreview(image)}
                  aria-label={`Preview ${work.title} design ${index + 1}`}
                >
                  <Image
                    src={image}
                    alt={`${work.title} design ${index + 1}`}
                    fill
                    sizes="(max-width: 640px) 44vw, 150px"
                  />
                </button>
              ))}
            </div>
          )}

          <div className="work-dialog-grid">
            <div className="work-dialog-box">
              <span className="work-dialog-box-label">THE CHALLENGE</span>
              <p>{work.challenge}</p>
            </div>
            <div className="work-dialog-box">
              <span className="work-dialog-box-label">THE OUTCOME</span>
              <p>{work.outcome}</p>
            </div>
          </div>

          <div className="work-dialog-footer">
            <ul className="work-dialog-tags" aria-label="Tools and disciplines">
              {work.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
            <div className="work-dialog-actions">
              {work.url && (
                <a
                  href={work.url}
                  target="_blank"
                  rel="noreferrer"
                  className="work-dialog-live-btn"
                >
                  Visit Live Site
                </a>
              )}
              {work.repositoryUrl && (
                <a
                  href={work.repositoryUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="work-dialog-live-btn"
                >
                  View Repository
                </a>
              )}
              <button
                type="button"
                className="work-dialog-lead-btn"
                onClick={handleLeadClick}
              >
                Lead: {work.leadName}
              </button>
            </div>
          </div>
        </div>
      </dialog>

      {previewImage && (
        <dialog
          ref={previewRef}
          className="work-preview-dialog"
          aria-label="Design image preview"
          onClose={() => setPreviewImage(null)}
          onClick={(event) => {
            if (event.target === previewRef.current) closePreview();
          }}
        >
          <div className="work-preview-inner">
            <button
              type="button"
              className="work-preview-close"
              aria-label="Close image preview"
              onClick={closePreview}
            >
              ×
            </button>
            <Image
              src={previewImage}
              alt={`${work.title} large preview`}
              width={900}
              height={900}
              className="work-preview-image"
              sizes="(max-width: 760px) 92vw, 720px"
            />
          </div>
        </dialog>
      )}
    </>
  );
}
