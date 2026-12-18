"use client";

import * as React from "react";
import { Code2, Brain, Layers, ClipboardCheck, ArrowUpRight } from "lucide-react";

const SERVICES = [
  {
    number: "01",
    title: "Full-Stack Web Development",
    description:
      "Building responsive web interfaces and backend workflows using React, Next.js, TypeScript, Node.js, and modern databases.",
    tags: ["Next.js", "React", "TypeScript"],
    icon: Code2,
    href: "#projects",
  },
  {
    number: "02",
    title: "AI-Powered Application Development",
    description:
      "Integrating Machine Learning concepts, Generative AI, Google Gemini API, and Prompt Engineering into practical software tools.",
    tags: ["Generative AI", "Gemini API", "Python"],
    icon: Brain,
    href: "#projects",
  },
  {
    number: "03",
    title: "Web Application Solutions",
    description:
      "Developing structured database schemas, API integrations, and automated testing workflows with PostgreSQL, MongoDB, Prisma ORM, and Vitest.",
    tags: ["PostgreSQL", "MongoDB", "Prisma ORM"],
    icon: Layers,
    href: "#projects",
  },
  {
    number: "04",
    title: "Digital Solutions and Project Coordination",
    description:
      "Coordinating confirmed client requirements, task delegation, milestone tracking, and team delivery workflows.",
    tags: ["Client Communication", "Task Coordination"],
    icon: ClipboardCheck,
    href: "#experience",
  },
];

export function ServicesSection() {
  return (
    <section
      id="services"
      className="py-10 sm:py-14 scroll-mt-20 bg-white"
    >
      <div className="mx-2 sm:mx-4 lg:mx-6 rounded-[32px] sm:rounded-[44px] bg-dark-diagonal text-white py-14 sm:py-20 px-4 sm:px-8 lg:px-12 relative overflow-hidden border border-white/10 shadow-xl">
        {/* Subtle Warm Orange Glow */}
        <div
          className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#F97316]/15 blur-3xl pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative max-w-6xl mx-auto">
          {/* Header Row */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
            <div>
              <span className="inline-block text-xs font-semibold uppercase tracking-wider text-[#F97316] mb-2">
                Capabilities &amp; Focus Areas
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
                My <span className="text-[#F97316]">Services</span>
              </h2>
            </div>

            <p className="text-xs sm:text-sm text-neutral-300 max-w-md leading-relaxed">
              Core engineering focus areas shaped by hands-on project development, hackathon builds, and operational coordination experience.
            </p>
          </div>

          {/* Horizontally Arranged Rounded Service Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SERVICES.map((service) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.number}
                  className="group relative rounded-3xl bg-white/[0.06] hover:bg-white/[0.1] border border-white/15 hover:border-[#F97316]/70 p-5 sm:p-6 transition-all flex flex-col justify-between backdrop-blur-xs"
                >
                  <div>
                    {/* Card Header */}
                    <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10">
                      <div className="w-10 h-10 rounded-2xl bg-[#F97316]/15 border border-[#F97316]/30 text-[#F97316] flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-mono font-semibold text-neutral-400">
                        {service.number}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-[#F97316] transition-colors leading-snug mb-2.5">
                      {service.title}
                    </h3>

                    {/* Description */}
                    <p className="text-xs text-neutral-300 leading-relaxed mb-5">
                      {service.description}
                    </p>
                  </div>

                  {/* Bottom Tags + Corner Action Arrow */}
                  <div className="pt-4 border-t border-white/10 flex items-end justify-between gap-2">
                    <div className="flex flex-wrap gap-1.5">
                      {service.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded-full bg-white/10 text-[10px] font-medium text-neutral-200"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <a
                      href={service.href}
                      className="w-10 h-10 rounded-full bg-neutral-800 group-hover:bg-[#F97316] border border-white/15 flex items-center justify-center text-white shrink-0 transition-colors"
                      aria-label={`Explore ${service.title}`}
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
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
