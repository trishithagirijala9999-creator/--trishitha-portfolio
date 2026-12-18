"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUp, ArrowUpRight, Mail, MapPin } from "lucide-react";
import {
  LinkedInIcon,
  GitHubIcon,
  LeetCodeIcon,
  CodeChefIcon,
} from "@/components/ui/platform-icons";
import { mainNavItems } from "@/config/navigation";
import { CONTACT_INFO } from "@/data/portfolio-data";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-dark-diagonal text-white rounded-t-[32px] sm:rounded-t-[44px] mt-8 pt-12 sm:pt-16 pb-8 border-t border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top "Let's Connect There" Banner */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-10 border-b border-white/10">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            Let&apos;s Connect{" "}
            <span className="text-[#F97316]">There</span>
          </h2>

          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#F97316] hover:bg-orange-600 text-white text-sm font-semibold transition-all shadow-md self-start sm:self-auto"
          >
            <span>Contact Me</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Middle Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 py-10 border-b border-white/10">
          {/* Brand & Bio */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-[#F97316] text-white font-bold text-xs flex items-center justify-center shadow-xs">
                TG
              </div>
              <span className="text-lg font-bold tracking-tight text-white">
                TRISHITHA GIRIJALA
              </span>
            </div>

            <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed max-w-md">
              Third-year B.Tech Computer Science and Engineering student specializing in AI &amp; ML at Sasi Institute of Technology &amp; Engineering (Class of 2028, CGPA 8.7/10). Focused on Full-Stack Development and Generative AI.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href="https://github.com/trishithagirijala9999-creator"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#F97316] border border-white/15 flex items-center justify-center transition-colors"
                aria-label="GitHub"
              >
                <GitHubIcon fill="#FFFFFF" className="w-4 h-4" />
              </a>

              <a
                href="https://www.linkedin.com/in/trishitha-girijala-b6a99b338/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#F97316] border border-white/15 flex items-center justify-center transition-colors"
                aria-label="LinkedIn"
              >
                <LinkedInIcon fill="#FFFFFF" className="w-4 h-4" />
              </a>

              <a
                href="https://leetcode.com/u/aLaXIVlhpC/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#F97316] border border-white/15 flex items-center justify-center transition-colors"
                aria-label="LeetCode"
              >
                <LeetCodeIcon fill="#FFFFFF" className="w-4 h-4" />
              </a>

              <a
                href="https://www.codechef.com/users/true_fawn"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#F97316] border border-white/15 flex items-center justify-center transition-colors"
                aria-label="CodeChef"
              >
                <CodeChefIcon fill="#FFFFFF" className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-sm font-bold text-[#F97316] uppercase tracking-wider">
              Navigation
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm text-neutral-300">
              {mainNavItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={`/${item.href}`}
                    className="hover:text-[#F97316] transition-colors"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/resume"
                  className="hover:text-[#F97316] transition-colors font-semibold text-white"
                >
                  Resume
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="text-sm font-bold text-[#F97316] uppercase tracking-wider">
              Contact
            </h3>
            <div className="space-y-2.5 text-xs sm:text-sm text-neutral-300">
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="flex items-center gap-2 hover:text-[#F97316] transition-colors break-all"
              >
                <Mail className="w-4 h-4 text-[#F97316] shrink-0" />
                <span>{CONTACT_INFO.email}</span>
              </a>

              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#F97316] shrink-0 mt-0.5" />
                <span>Andhra Pradesh, India</span>
              </div>

              <div className="pt-2 flex flex-wrap gap-2">
                <a
                  href="https://www.linkedin.com/in/trishitha-girijala-b6a99b338/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 text-xs text-white transition-colors"
                >
                  LinkedIn
                </a>
                <a
                  href="https://github.com/trishithagirijala9999-creator"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 text-xs text-white transition-colors"
                >
                  GitHub
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-400">
          <p>
            Copyright &copy; {currentYear} Trishitha Girijala. All Rights Reserved.
          </p>

          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-[#F97316] text-white transition-colors cursor-pointer"
            aria-label="Back to top"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            <span>Back to Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
