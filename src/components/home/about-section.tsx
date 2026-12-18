"use client";

import * as React from "react";
import { GraduationCap, Building, Calendar, MapPin, Sparkles } from "lucide-react";

export function AboutSection() {
  return (
    <section
      id="about"
      className="py-14 sm:py-20 bg-white text-slate-900 border-b border-slate-100 scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-50 border border-orange-200 text-[#F97316] text-xs font-semibold uppercase tracking-wider mb-2.5">
            About Me
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 mb-2">
            Academic Background &amp; <span className="text-[#F97316]">Profile</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Third-year undergraduate computer science student focused on practical software engineering and applied AI.
          </p>
        </div>

        {/* Clean Two-Card Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Concise Bio Card */}
          <div className="lg:col-span-7 rounded-3xl bg-[#F8FAFC] border border-slate-200 p-6 sm:p-8 flex flex-col justify-between space-y-5">
            <div className="space-y-3.5">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#F97316]">
                <Sparkles className="w-4 h-4" />
                <span>Career Focus</span>
              </div>

              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                I am a third-year <strong className="text-slate-900">B.Tech Computer Science and Engineering</strong> student specializing in <strong className="text-slate-900">Artificial Intelligence and Machine Learning</strong> at Sasi Institute of Technology &amp; Engineering, maintaining an <strong className="text-emerald-700">8.7/10 CGPA</strong>.
              </p>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                My technical interests center on <strong className="text-slate-800">AI</strong>, <strong className="text-slate-800">Generative AI</strong>, and <strong className="text-slate-800">Full-Stack Development</strong>—building reliable, user-centered web applications and participating in hackathons to solve practical real-world challenges.
              </p>
            </div>

            {/* Interests Tags */}
            <div className="pt-4 border-t border-slate-200 flex flex-wrap gap-2">
              {[
                "Artificial Intelligence",
                "Generative AI",
                "Full-Stack Development",
                "Problem Solving",
              ].map((interest) => (
                <span
                  key={interest}
                  className="px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-semibold text-slate-700"
                >
                  {interest}
                </span>
              ))}
            </div>
          </div>

          {/* Right: Compact Education Card */}
          <div className="lg:col-span-5 rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 shadow-xs flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-orange-50 border border-orange-200 text-[#F97316] flex items-center justify-center">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide">
                    Education
                  </h3>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold">
                  CGPA: 8.7/10
                </span>
              </div>

              <div>
                <h4 className="text-base font-bold text-slate-900">
                  B.Tech – Computer Science &amp; Engineering
                </h4>
                <p className="text-xs sm:text-sm font-semibold text-[#F97316] mt-0.5">
                  Artificial Intelligence &amp; Machine Learning
                </p>
              </div>

              <div className="space-y-2 text-xs sm:text-sm text-slate-600 pt-1">
                <div className="flex items-start gap-2">
                  <Building className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                  <span>Sasi Institute of Technology &amp; Engineering</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-slate-400 shrink-0" />
                  <span>Third Year &bull; Expected Graduation: 2028</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
                  <span>Andhra Pradesh, India</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
