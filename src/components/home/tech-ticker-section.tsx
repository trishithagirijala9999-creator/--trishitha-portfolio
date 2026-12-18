"use client";

import * as React from "react";

const TICKER_ITEMS = [
  "Python",
  "Java",
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Tailwind CSS",
  "PostgreSQL",
  "MongoDB",
  "Generative AI",
];

function StarSeparator() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="w-4 h-4 text-orange-200 shrink-0"
      aria-hidden="true"
    >
      <path d="M12 2L14.6 9.4L22 12L14.6 14.6L12 22L9.4 14.6L2 12L9.4 9.4L12 2Z" />
    </svg>
  );
}

export function TechTickerSection() {
  const repeatedItems = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <section
      aria-label="Technology Stack Ticker"
      className="py-4 bg-white overflow-hidden"
    >
      <div className="bg-[#F97316] text-white py-3.5 sm:py-4 border-y border-orange-600 shadow-sm ticker-wrapper overflow-hidden">
        <div className="animate-ticker items-center gap-6 sm:gap-8">
          {repeatedItems.map((tech, idx) => (
            <div
              key={`${tech}-${idx}`}
              className="inline-flex items-center gap-6 sm:gap-8 shrink-0"
            >
              <span className="text-sm sm:text-base font-bold tracking-wide whitespace-nowrap">
                {tech}
              </span>
              <StarSeparator />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
