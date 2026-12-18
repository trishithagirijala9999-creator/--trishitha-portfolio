"use client";

import * as React from "react";
import { ArrowUpRight } from "lucide-react";
import {
  GitHubIcon,
  LeetCodeIcon,
  CodeChefIcon,
} from "@/components/ui/platform-icons";

export function CodingProfilesSection() {
  const profiles = [
    {
      platform: "GitHub",
      handle: "trishithagirijala9999-creator",
      url: "https://github.com/trishithagirijala9999-creator",
      description:
        "Full-stack web applications, Next.js platforms, and Python repositories.",
      brandColor: "#FFFFFF",
      iconBg: "bg-slate-900 text-white",
    },
    {
      platform: "LeetCode",
      handle: "aLaXIVlhpC",
      url: "https://leetcode.com/u/aLaXIVlhpC/",
      description:
        "Data structures and algorithmic problem-solving for technical interview preparation.",
      brandColor: "#FFA116",
      iconBg: "bg-orange-50 border border-orange-200",
    },
    {
      platform: "CodeChef",
      handle: "true_fawn",
      url: "https://www.codechef.com/users/true_fawn",
      description:
        "Competitive programming contests and Python algorithmic practice.",
      brandColor: "#5B4636",
      iconBg: "bg-stone-50 border border-stone-200",
    },
  ];

  return (
    <section
      id="coding-profiles"
      className="py-14 sm:py-20 bg-white text-slate-900 border-b border-slate-200 scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-50 border border-orange-200 text-[#F97316] text-xs font-semibold uppercase tracking-wider mb-2.5">
            Coding Profiles
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 mb-2">
            Competitive Programming &amp;{" "}
            <span className="text-[#F97316]">Repositories</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Direct links to my verified version control and algorithmic practice profiles.
          </p>
        </div>

        {/* Clickable Rounded Profile Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {profiles.map((profile) => (
            <a
              key={profile.platform}
              href={profile.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit Trishitha Girijala's ${profile.platform} profile (opens in new tab)`}
              className="group bg-[#F8FAFC] hover:bg-white border border-slate-200 hover:border-orange-300 rounded-3xl p-6 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4 pb-3 border-b border-slate-200/70">
                  <div
                    className={`w-11 h-11 rounded-2xl ${profile.iconBg} flex items-center justify-center shrink-0 shadow-2xs`}
                  >
                    {profile.platform === "GitHub" && (
                      <GitHubIcon fill={profile.brandColor} className="w-5 h-5 text-white" />
                    )}
                    {profile.platform === "LeetCode" && (
                      <LeetCodeIcon fill={profile.brandColor} className="w-5 h-5 text-[#FFA116]" />
                    )}
                    {profile.platform === "CodeChef" && (
                      <CodeChefIcon fill={profile.brandColor} className="w-5 h-5 text-[#5B4636]" />
                    )}
                  </div>
                  <div className="w-9 h-9 rounded-full bg-white border border-slate-200 group-hover:bg-[#F97316] group-hover:border-[#F97316] text-slate-700 group-hover:text-white flex items-center justify-center transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>

                <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#F97316] transition-colors mb-0.5">
                  {profile.platform}
                </h3>
                <p className="text-xs font-mono font-semibold text-[#F97316] mb-2.5 truncate">
                  @{profile.handle}
                </p>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-2">
                  {profile.description}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
