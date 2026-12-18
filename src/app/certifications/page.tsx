"use client";

import * as React from "react";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Maximize2 } from "lucide-react";
import { CERTIFICATES_DATA, CertificateItem } from "@/data/certificates-manifest";
import { CertificateLightbox } from "@/components/home/certificate-lightbox";

export default function CertificationsPage() {
  const [selectedCertificate, setSelectedCertificate] =
    useState<CertificateItem | null>(null);

  return (
    <div className="min-h-screen bg-white text-[#171717] py-10 sm:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back to Portfolio Navigation */}
        <div className="mb-8">
          <Link
            href="/#certifications"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-slate-300 bg-white hover:bg-slate-50 hover:border-[#F97316] text-slate-800 text-xs sm:text-sm font-semibold transition-colors shadow-2xs"
          >
            <ArrowLeft className="w-4 h-4 text-[#F97316]" />
            <span>Back to Portfolio</span>
          </Link>
        </div>

        {/* Page Header */}
        <div className="max-w-3xl mb-10">
          <span className="inline-block text-xs font-semibold uppercase tracking-wider text-[#F97316] mb-2">
            Credentials
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 mb-3">
            Verified <span className="text-[#F97316]">Certifications</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Click any certificate thumbnail to open the full-size original credential.
          </p>
        </div>

        {/* Certificate Thumbnail Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {CERTIFICATES_DATA.map((cert) => (
            <div
              key={cert.id}
              onClick={() => setSelectedCertificate(cert)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedCertificate(cert);
                }
              }}
              role="button"
              tabIndex={0}
              aria-label={`View certificate: ${cert.title}`}
              className="bg-white border border-slate-200 hover:border-orange-300 rounded-3xl overflow-hidden shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between group text-left"
            >
              <div>
                <div className="relative w-full aspect-[4/3] bg-slate-50 border-b border-slate-200 p-2.5 overflow-hidden">
                  <div className="relative w-full h-full">
                    <Image
                      src={cert.imagePath}
                      alt={cert.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-contain transition-transform duration-200 group-hover:scale-[1.01]"
                    />
                  </div>
                  <div className="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-full bg-white/95 border border-orange-200 text-slate-800 text-[11px] font-semibold flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity shadow-2xs">
                    <Maximize2 className="w-3 h-3 text-[#F97316]" />
                    <span>Preview</span>
                  </div>
                </div>

                <div className="p-5 pb-3">
                  <span className="inline-block text-[10px] font-semibold text-[#F97316] bg-orange-50 border border-orange-200 px-2.5 py-0.5 rounded-full mb-2">
                    {cert.category}
                  </span>
                  <h2 className="text-sm font-bold text-slate-900 group-hover:text-[#F97316] transition-colors leading-snug mb-1">
                    {cert.title}
                  </h2>
                  <p className="text-xs text-slate-500 font-medium">
                    {cert.issuer}
                  </p>
                </div>
              </div>

              <div className="px-5 py-3.5 border-t border-slate-100 flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-[#F97316] group-hover:text-orange-600">
                  View Certificate
                </span>

                {cert.verificationUrl && (
                  <a
                    href={cert.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1 font-semibold text-slate-700 hover:text-[#F97316] transition-colors"
                    aria-label={`Verify certificate online: ${cert.title}`}
                  >
                    <span>Verify Certificate</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <CertificateLightbox
        certificate={selectedCertificate}
        onClose={() => setSelectedCertificate(null)}
      />
    </div>
  );
}
