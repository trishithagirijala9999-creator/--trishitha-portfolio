import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="py-16 sm:py-24 bg-[#F8FAFC] text-slate-900 border-b border-slate-200 scroll-mt-20"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 mb-6">
          Skills &amp; <span className="text-[#F97316]">Toolkit</span>
        </h2>

        <Link
          href="/skills"
          className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#F97316] hover:bg-orange-600 text-white text-sm font-bold transition-all shadow-sm"
        >
          <span>Explore Skills</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
}
