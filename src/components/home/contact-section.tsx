"use client";

import * as React from "react";
import { useState } from "react";
import { Mail, Phone, MapPin, Send, Copy, Check, Info } from "lucide-react";
import {
  LinkedInIcon,
  GitHubIcon,
  LeetCodeIcon,
  CodeChefIcon,
  WhatsAppIcon,
} from "@/components/ui/platform-icons";
import { CONTACT_INFO, SOCIAL_PROFILES } from "@/data/portfolio-data";

const CONTACT_SOCIAL_LINKS = [
  { id: "linkedin", Icon: LinkedInIcon, fill: "#0A66C2" },
  { id: "github", Icon: GitHubIcon, fill: "#181717" },
  { id: "leetcode", Icon: LeetCodeIcon, fill: "#FFA116" },
  { id: "codechef", Icon: CodeChefIcon, fill: "#5B4638" },
  { id: "whatsapp", Icon: WhatsAppIcon, fill: "#25D366" },
].flatMap(({ id, Icon, fill }) => {
  const profile = SOCIAL_PROFILES.find((item) => item.id === id);
  return profile ? [{ ...profile, Icon, fill }] : [];
});

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [draftPrepared, setDraftPrepared] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard API fallback ignored cleanly
    }
  };

  const handleComposeMail = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      formData.subject.trim() || `Portfolio Inquiry from ${formData.name.trim()}`
    );
    const body = encodeURIComponent(
      `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\n${formData.message.trim()}`
    );
    window.location.href = `mailto:${CONTACT_INFO.email}?subject=${subject}&body=${body}`;
    setDraftPrepared(true);
  };

  return (
    <section
      id="contact"
      className="py-16 sm:py-24 bg-white text-slate-900 scroll-mt-20 relative overflow-hidden"
    >
      {/* Subtle Decorative Orange Accents */}
      <div
        className="absolute top-12 right-10 w-64 h-64 rounded-full bg-orange-50 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Minimal Centered Heading */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 leading-tight">
            Contact <span className="text-[#F97316]">Me</span>
          </h2>
        </div>

        {/* Contact Details Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5">
          {/* Email + Copy */}
          <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200 hover:border-orange-300 transition-colors p-4 flex items-center justify-between gap-2">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-full bg-orange-50 border border-orange-200 text-[#F97316] flex items-center justify-center shrink-0">
                <Mail className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
                  Email
                </span>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="text-xs font-bold text-slate-900 hover:text-[#F97316] transition-colors truncate block"
                >
                  {CONTACT_INFO.email}
                </a>
              </div>
            </div>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="p-2 rounded-full bg-white border border-slate-200 hover:border-orange-300 text-slate-600 hover:text-[#F97316] transition-colors cursor-pointer shrink-0"
              aria-label="Copy email address"
              title="Copy email"
            >
              {copiedEmail ? (
                <Check className="w-3.5 h-3.5 text-emerald-600" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
            </button>
          </div>

          {/* Phone */}
          <a
            href={`tel:${CONTACT_INFO.phone}`}
            className="rounded-2xl bg-[#F8FAFC] border border-slate-200 hover:border-orange-300 transition-colors p-4 flex items-center gap-3 group"
          >
            <div className="w-9 h-9 rounded-full bg-orange-50 border border-orange-200 text-[#F97316] flex items-center justify-center shrink-0">
              <Phone className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
                Phone
              </span>
              <span className="text-xs font-bold text-slate-900 group-hover:text-[#F97316] transition-colors block truncate">
                {CONTACT_INFO.phoneDisplay}
              </span>
            </div>
          </a>

          {/* Location */}
          <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200 p-4 flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-orange-50 border border-orange-200 text-[#F97316] flex items-center justify-center shrink-0">
              <MapPin className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
                Location
              </span>
              <span className="text-xs font-bold text-slate-900 block">
                Andhra Pradesh, India
              </span>
            </div>
          </div>
        </div>

        {/* Social & Contact Links */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 mb-8 sm:mb-10">
          {CONTACT_SOCIAL_LINKS.map(({ id, name, url, Icon, fill }) => (
            <a
              key={id}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#F8FAFC] border border-slate-200 hover:border-orange-300 hover:bg-orange-50/50 text-slate-800 hover:text-[#F97316] text-xs font-semibold transition-colors"
            >
              <Icon fill={fill} className="w-3.5 h-3.5 shrink-0" />
              <span>{name}</span>
            </a>
          ))}
        </div>

        {/* Clean Rounded Contact Form */}
        <div className="rounded-3xl bg-[#F8FAFC] border border-slate-200 p-6 sm:p-8 shadow-xs">
          <form onSubmit={handleComposeMail} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Your Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="Enter your name"
                  className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-2xl border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#F97316]/30 focus:border-[#F97316] text-slate-900 placeholder:text-slate-400"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Your Email *
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  placeholder="Enter your email address"
                  className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-2xl border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#F97316]/30 focus:border-[#F97316] text-slate-900 placeholder:text-slate-400"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Subject
              </label>
              <input
                type="text"
                value={formData.subject}
                onChange={(e) =>
                  setFormData({ ...formData, subject: e.target.value })
                }
                placeholder="e.g. Software Engineering Internship / Project Collaboration"
                className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-2xl border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#F97316]/30 focus:border-[#F97316] text-slate-900 placeholder:text-slate-400"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Message *
              </label>
              <textarea
                rows={4}
                required
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                placeholder="Write your message here..."
                className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-2xl border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#F97316]/30 focus:border-[#F97316] text-slate-900 placeholder:text-slate-400"
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-[#F97316] hover:bg-orange-600 text-white text-xs sm:text-sm font-bold transition-colors shadow-xs cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Compose Email to Send</span>
              </button>

              <p className="text-[11px] text-slate-500">
                Opens your default email client addressed to {CONTACT_INFO.email}.
              </p>
            </div>

            {draftPrepared && (
              <div className="mt-3 p-3.5 rounded-2xl bg-orange-50 border border-orange-200 text-xs text-slate-800 flex items-start gap-2">
                <Info className="w-4 h-4 text-[#F97316] shrink-0 mt-0.5" />
                <span>
                  An email draft has been opened in your mail client for{" "}
                  <strong>{CONTACT_INFO.email}</strong>. If your browser does not open a mail app, you can copy the email address above to reach out directly.
                </span>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
