"use client";

import * as React from "react";
import { Trophy, Terminal, CheckCircle2, Sparkles } from "lucide-react";
import { HACKATHONS_DATA } from "@/data/portfolio-data";

export function HackathonsSection() {
  return (
    <section
      id="hackathons"
      className="py-10 sm:py-14 bg-white scroll-mt-20"
    >
      <div className="mx-2 sm:mx-4 lg:mx-6 rounded-[32px] sm:rounded-[44px] bg-dark-diagonal text-white py-14 sm:py-20 px-4 sm:px-8 lg:px-12 relative overflow-hidden border border-white/10 shadow-xl">
        {/* Ambient Orange Glow */}
        <div
          className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-[#F97316]/15 blur-3xl pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[#F97316] text-xs font-semibold uppercase tracking-wider mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Hackathons &amp; Verified Highlights</span>
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-2">
              Project Highlights &amp;{" "}
              <span className="text-[#F97316]">Hackathons</span>
            </h2>
            <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
              Verified competitive hackathon participation and specialized technical workshops focused on applied AI and rapid software prototyping.
            </p>
          </div>

          {/* Rounded Dark Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {HACKATHONS_DATA.map((event) => {
              const isWorkshop = event.type === "Technical Workshop";
              return (
                <div
                  key={event.id}
                  className="rounded-3xl bg-white/[0.06] hover:bg-white/[0.1] border border-white/15 hover:border-[#F97316]/70 p-6 transition-all flex flex-col justify-between backdrop-blur-xs"
                >
                  <div>
                    {/* Top Row */}
                    <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-white/10">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                          isWorkshop
                            ? "bg-emerald-500/15 border-emerald-400/30 text-emerald-300"
                            : "bg-[#F97316]/20 border-[#F97316]/40 text-[#FDBA74]"
                        }`}
                      >
                        {event.type}
                      </span>
                      <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-[#F97316]">
                        {isWorkshop ? (
                          <Terminal className="w-4 h-4" />
                        ) : (
                          <Trophy className="w-4 h-4" />
                        )}
                      </div>
                    </div>

                    {/* Event Title & Organizer */}
                    <h3 className="text-base sm:text-lg font-bold text-white leading-snug mb-1">
                      {event.title}
                    </h3>
                    <p className="text-xs font-semibold text-[#F97316] mb-3">
                      {event.organizer}
                    </p>

                    {/* Description */}
                    <p className="text-xs text-neutral-300 leading-relaxed mb-4">
                      {event.description}
                    </p>
                  </div>

                  {/* Outcomes */}
                  <div className="pt-3 border-t border-white/10 space-y-1.5">
                    {event.keyOutcomes.slice(0, 2).map((outcome, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-2 text-[11px] text-neutral-200"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#F97316] shrink-0 mt-0.5" />
                        <span>{outcome}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
