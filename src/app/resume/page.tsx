"use client";

import * as React from "react";
import Link from "next/link";
import {
  Printer,
  ArrowLeft,
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  Github,
  Linkedin,
  Code2,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ResumePage() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 sm:py-12 print:p-0 print:bg-white text-gray-900">
      {/* Top Action Bar (Hidden on Print) */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 mb-6 flex items-center justify-between print:hidden">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-semibold text-gray-700 hover:text-gray-950 px-3.5 py-2 rounded-lg bg-white border border-gray-300 shadow-xs hover:bg-gray-50 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Portfolio</span>
        </Link>

        <div className="flex items-center gap-3">
          <Button
            variant="primary"
            size="sm"
            onClick={handlePrint}
            className="shadow-xs font-semibold"
          >
            <Printer className="w-4 h-4 mr-1.5" />
            <span>Print / Save as PDF</span>
          </Button>
        </div>
      </div>

      {/* Resume Document Paper Container */}
      <div className="max-w-4xl mx-auto bg-white border border-gray-300 shadow-sm rounded-xl p-8 sm:p-12 print:border-none print:shadow-none print:p-0 print:rounded-none">
        {/* Header */}
        <header className="pb-6 border-b border-gray-200 text-center sm:text-left">
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-gray-950 uppercase mb-2">
            TRISHITHA GIRIJALA
          </h1>

          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-3 gap-y-1 text-xs text-gray-700 font-medium mb-3">
            <span>Koyyalagudem, Eluru District, Andhra Pradesh, India</span>
            <span>&bull;</span>
            <a
              href="tel:+918639959979"
              className="text-gray-900 font-bold hover:underline"
            >
              +91 86399 59979
            </a>
            <span>&bull;</span>
            <a
              href="mailto:trishithagirijala9999@gmail.com"
              className="text-blue-600 font-bold hover:underline"
            >
              trishithagirijala9999@gmail.com
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-1.5 text-xs text-blue-600 font-semibold">
            <a
              href="https://www.linkedin.com/in/trishitha-girijala-b6a99b338/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline flex items-center gap-1"
            >
              <span>LinkedIn</span>
              <ExternalLink className="w-3 h-3 print:hidden opacity-60" />
            </a>
            <span className="text-gray-400">&bull;</span>
            <a
              href="https://github.com/trishithagirijala9999-creator"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline flex items-center gap-1"
            >
              <span>GitHub</span>
              <ExternalLink className="w-3 h-3 print:hidden opacity-60" />
            </a>
            <span className="text-gray-400">&bull;</span>
            <a
              href="https://leetcode.com/u/aLaXIVlhpC/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline flex items-center gap-1"
            >
              <span>LeetCode</span>
              <ExternalLink className="w-3 h-3 print:hidden opacity-60" />
            </a>
            <span className="text-gray-400">&bull;</span>
            <a
              href="https://www.codechef.com/users/true_fawn"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline flex items-center gap-1"
            >
              <span>CodeChef</span>
              <ExternalLink className="w-3 h-3 print:hidden opacity-60" />
            </a>
          </div>
        </header>

        {/* Professional Summary */}
        <section className="py-5 border-b border-gray-200">
          <h2 className="text-xs font-bold font-mono tracking-widest uppercase text-blue-700 mb-2">
            PROFESSIONAL SUMMARY
          </h2>
          <p className="text-xs sm:text-[13px] text-gray-800 leading-relaxed font-normal">
            Motivated third-year B.Tech Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning, with an interest in Full-Stack Development and Generative AI. Hands-on experience building practical software projects using Python, JavaScript, React, Next.js, and modern web technologies. Interested in developing scalable, user-focused applications that solve real-world problems. Actively strengthening problem-solving and software engineering skills through hands-on projects, hackathons, and continuous learning.
          </p>
        </section>

        {/* Education */}
        <section className="py-5 border-b border-gray-200">
          <h2 className="text-xs font-bold font-mono tracking-widest uppercase text-blue-700 mb-3">
            EDUCATION
          </h2>
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-1">
            <h3 className="text-sm font-bold text-gray-950">
              Sasi Institute of Technology &amp; Engineering
            </h3>
            <span className="text-xs text-gray-600 font-medium">
              Tadepalligudem, Andhra Pradesh
            </span>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 text-xs text-gray-700">
            <span>
              Bachelor of Technology (B.Tech) – Computer Science and Engineering (AI &amp; ML)
            </span>
            <span className="font-semibold text-gray-950">
              Third Year (Expected Graduation: 2028) | CGPA: 8.7/10
            </span>
          </div>
        </section>

        {/* Technical Skills */}
        <section className="py-5 border-b border-gray-200">
          <h2 className="text-xs font-bold font-mono tracking-widest uppercase text-blue-700 mb-3">
            TECHNICAL SKILLS
          </h2>
          <div className="space-y-1.5 text-xs text-gray-800">
            <div>
              <strong className="text-gray-950">Programming:</strong> Python, Java, C, JavaScript, SQL
            </div>
            <div>
              <strong className="text-gray-950">Web Development:</strong> HTML, CSS, React, Next.js, TypeScript, Tailwind CSS
            </div>
            <div>
              <strong className="text-gray-950">Database and Backend:</strong> PostgreSQL, MongoDB, Prisma ORM, Node.js
            </div>
            <div>
              <strong className="text-gray-950">AI:</strong> Artificial Intelligence, Machine Learning, Generative AI, Google Gemini API, Prompt Engineering
            </div>
            <div>
              <strong className="text-gray-950">Tools:</strong> Git, GitHub, Streamlit, Vitest, PyCharm
            </div>
          </div>
        </section>

        {/* Projects */}
        <section className="py-5 border-b border-gray-200">
          <h2 className="text-xs font-bold font-mono tracking-widest uppercase text-blue-700 mb-3.5">
            PROJECTS
          </h2>

          <div className="space-y-4">
            {/* BuildFlow AI */}
            <div>
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-0.5">
                <h3 className="text-xs sm:text-sm font-bold text-gray-950">
                  BuildFlow AI – Construction Operations and Records Management Platform
                </h3>
                <span className="text-[11px] font-mono text-blue-700">
                  Next.js, TypeScript, Tailwind CSS, Prisma ORM, PostgreSQL, Vitest
                </span>
              </div>
              <p className="text-xs text-gray-700 leading-relaxed font-normal">
                Developing a construction operations and records management platform designed to organize project information and streamline construction-related workflows.
              </p>
            </div>

            {/* GrameenBiz AI */}
            <div>
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-0.5">
                <h3 className="text-xs sm:text-sm font-bold text-gray-950">
                  GrameenBiz AI – AI-Powered Rural Micro-Enterprise Advisory Platform
                </h3>
                <span className="text-[11px] font-mono text-blue-700">
                  Next.js, TypeScript, Python, AI/ML APIs
                </span>
              </div>
              <p className="text-xs text-gray-700 leading-relaxed font-normal">
                Developing an AI-powered advisory platform designed to support rural micro-entrepreneurs with business guidance and financial planning.
              </p>
            </div>

            {/* AgriDirect */}
            <div>
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-0.5">
                <h3 className="text-xs sm:text-sm font-bold text-gray-950">
                  AgriDirect – Farmer-to-Market Platform
                </h3>
                <span className="text-[11px] font-mono text-blue-700">
                  Next.js, React, JavaScript, Tailwind CSS, MongoDB, JWT
                </span>
              </div>
              <p className="text-xs text-gray-700 leading-relaxed font-normal">
                Developed a farmer-to-buyer marketplace that connects farmers and buyers through product listings, inventory management, search, and order management.
              </p>
            </div>

            {/* AgriMarket AI */}
            <div>
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-0.5">
                <h3 className="text-xs sm:text-sm font-bold text-gray-950">
                  AgriMarket AI – AI-Powered Agricultural Market Intelligence Platform
                </h3>
                <span className="text-[11px] font-mono text-blue-700">
                  Python, Data Analysis, AI/ML APIs, Market Intelligence
                </span>
              </div>
              <p className="text-xs text-gray-700 leading-relaxed font-normal">
                Working on an AI-powered agricultural market intelligence platform designed to help farmers make informed selling decisions through market insights and price discovery.
              </p>
            </div>

            {/* Escape Sequence */}
            <div>
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-0.5">
                <h3 className="text-xs sm:text-sm font-bold text-gray-950">
                  Escape Sequence – Python Escape Room Game
                </h3>
                <span className="text-[11px] font-mono text-blue-700">
                  Python, Streamlit, Random Module, Algorithmic Logic
                </span>
              </div>
              <p className="text-xs text-gray-700 leading-relaxed font-normal">
                Built an interactive Python escape-room game featuring puzzle-solving challenges and logical problem-solving through an engaging game experience. Live Demo: https://escape-room-game.streamlit.app/
              </p>
            </div>
          </div>
        </section>

        {/* Experience */}
        <section className="py-5 border-b border-gray-200">
          <h2 className="text-xs font-bold font-mono tracking-widest uppercase text-blue-700 mb-3">
            EXPERIENCE
          </h2>
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-1.5">
            <h3 className="text-sm font-bold text-gray-950">
              Administrator – Raambow Tech Solutions
            </h3>
            <span className="text-xs font-medium text-gray-600">
              Operations &amp; Administration
            </span>
          </div>
          <ul className="list-disc pl-5 text-xs text-gray-700 space-y-1">
            <li>Communicate with clients after projects or deals are confirmed.</li>
            <li>Collect and organize project requirements.</li>
            <li>Assign tasks to team members.</li>
            <li>Coordinate project progress and completion.</li>
            <li>Coordinate team-member payments after project completion.</li>
          </ul>
        </section>

        {/* Hackathons & Achievements */}
        <section className="py-5 border-b border-gray-200">
          <h2 className="text-xs font-bold font-mono tracking-widest uppercase text-blue-700 mb-2.5">
            HACKATHONS &amp; ACHIEVEMENTS
          </h2>
          <ul className="list-disc pl-5 text-xs text-gray-700 space-y-1">
            <li>Participated in five hackathons, including Smart India Hackathon twice (SIH26091 &amp; SIH26132).</li>
            <li>FORGE INSPIRA 2025 – Hackathon Participation.</li>
            <li>Google for Developers – Build with AI 2026.</li>
            <li>Generative AI Workshop with Python – FORGE INSPIRA 2025.</li>
          </ul>
        </section>

        {/* Certifications */}
        <section className="pt-5">
          <h2 className="text-xs font-bold font-mono tracking-widest uppercase text-blue-700 mb-2">
            CERTIFICATIONS
          </h2>
          <p className="text-xs text-gray-700 leading-relaxed">
            NPTEL – Internet of Things (IoT), Elite + Silver &bull; CodeChef – Python &bull; HackerRank – Python (Basic) &bull; PurpleLane – DSA Problem Solving &bull; C Programming Practice &bull; AI for Techies – Python Using AI Workshop &bull; GUVI Certificates &bull; Hack2Skill Verified Certificate
          </p>
        </section>
      </div>
    </div>
  );
}

