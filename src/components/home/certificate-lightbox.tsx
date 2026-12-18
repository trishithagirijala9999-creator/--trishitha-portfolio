"use client";

import * as React from "react";
import { useState, useEffect } from "react";
import Image from "next/image";
import { X, ExternalLink, Award } from "lucide-react";
import { CertificateItem } from "@/data/certificates-manifest";

interface CertificateLightboxProps {
  certificate: CertificateItem | null;
  onClose: () => void;
}

export function CertificateLightbox({
  certificate,
  onClose,
}: CertificateLightboxProps) {
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageError(false);
  }, [certificate]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (certificate) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [certificate, onClose]);

  if (!certificate) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-slate-900/70 backdrop-blur-xs"
        aria-hidden="true"
      />

      {/* Modal Window */}
      <div
        className="relative w-full max-w-4xl bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden z-10 flex flex-col max-h-[92vh] text-slate-800"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-cert-title"
      >
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-200 flex items-start justify-between gap-4 bg-slate-50">
          <div className="min-w-0">
            <span className="inline-block text-[11px] font-semibold text-[#F97316] bg-orange-50 border border-orange-200 px-2.5 py-0.5 rounded-full mb-1.5">
              {certificate.category}
            </span>

            <h3
              id="modal-cert-title"
              className="text-base sm:text-xl font-bold text-slate-900 tracking-tight leading-snug"
            >
              {certificate.title}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 font-medium mt-0.5">
              {certificate.issuer}
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg border border-slate-200 bg-white text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer shrink-0"
            aria-label="Close certificate preview"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Full Certificate Image Container */}
        <div className="p-4 sm:p-6 overflow-y-auto bg-slate-100 flex items-center justify-center">
          {!imageError ? (
            <div className="w-full flex items-center justify-center">
              <Image
                src={certificate.imagePath}
                alt={certificate.title}
                width={certificate.width}
                height={certificate.height}
                priority
                className="w-auto h-auto max-w-full max-h-[68vh] object-contain rounded-lg bg-white border border-slate-200 shadow-sm"
                onError={() => setImageError(true)}
              />
            </div>
          ) : (
            <div className="p-6 rounded-xl bg-white border border-slate-200 text-center max-w-md">
              <Award className="w-10 h-10 text-blue-600 mx-auto mb-3" />
              <p className="text-sm font-semibold text-slate-900 mb-1">
                {certificate.title}
              </p>
              <p className="text-xs text-slate-600">{certificate.description}</p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 sm:p-5 border-t border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-slate-600 max-w-xl">
            {certificate.description}
          </p>

          <div className="flex items-center gap-2 ml-auto">
            {certificate.verificationUrl && (
              <a
                href={certificate.verificationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F97316] text-white text-xs font-semibold hover:bg-orange-600 transition-colors"
              >
                <span>Verify Certificate</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}

            <button
              onClick={onClose}
              className="px-4 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-xs font-semibold text-slate-700 transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
