"use client";

import { useCallback, useEffect, useState } from "react";
import { ArrowDownToLine, X } from "lucide-react";
import { CvDownloadLink } from "@/components/cv-download-link";

const seenKey = "niranjan-cv-prompt-dismissed";

export function CvDownloadModal() {
  const [isOpen, setIsOpen] = useState(false);

  const closeModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        if (window.sessionStorage.getItem(seenKey)) return;
        window.sessionStorage.setItem(seenKey, "true");
      } catch {
        // The regular CV link remains available when storage is blocked.
        return;
      }
      setIsOpen(true);
    }, 700);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeModal();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, closeModal]);

  if (!isOpen) return null;

  return (
    <div className="cv-modal-backdrop" onMouseDown={(event) => {
      if (event.target === event.currentTarget) closeModal();
    }}>
      <section
        aria-labelledby="cv-modal-title"
        aria-modal="true"
        className="cv-modal"
        role="dialog"
      >
        <button
          aria-label="Close CV download prompt"
          autoFocus
          className="cv-modal-close"
          onClick={closeModal}
          type="button"
        >
          <X size={19} />
        </button>
        <span className="cv-modal-kicker">A QUICK INTRODUCTION</span>
        <h2 id="cv-modal-title">Want to know more about my work?</h2>
        <p>Download my CV for a closer look at my cybersecurity experience, projects, and skills.</p>
        <CvDownloadLink
          className="cv-modal-download"
          onClick={closeModal}
        >
          Download my CV <ArrowDownToLine size={18} />
        </CvDownloadLink>
        <button className="cv-modal-later" onClick={closeModal} type="button">
          Maybe later
        </button>
      </section>
    </div>
  );
}
