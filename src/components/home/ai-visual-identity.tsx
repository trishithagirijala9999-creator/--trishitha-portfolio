"use client";

import * as React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Sparkles, Brain, Cpu } from "lucide-react";
import { PROFILE_IMAGES } from "@/data/portfolio-data";

interface AiVisualIdentityProps {
  imageSrc?: string;
  altText?: string;
}

export function AiVisualIdentity({
  imageSrc = PROFILE_IMAGES.primary.src,
  altText = PROFILE_IMAGES.primary.alt,
}: AiVisualIdentityProps) {
  const shouldReduceMotion = useReducedMotion();

  // Gentle floating animation for the top-right sphere
  const floatSphereTop = shouldReduceMotion
    ? {}
    : {
        y: [0, -8, 0],
        x: [0, 4, 0],
        transition: {
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        },
      };

  // Gentle floating animation for the bottom-left sphere
  const floatSphereBottom = shouldReduceMotion
    ? {}
    : {
        y: [0, 8, 0],
        x: [0, -4, 0],
        transition: {
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.5,
        },
      };

  // Gentle pulse for the ambient glow
  const pulseGlow = shouldReduceMotion
    ? {}
    : {
        scale: [1, 1.04, 1],
        opacity: [0.75, 0.95, 0.75],
        transition: {
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        },
      };

  return (
    <div className="relative w-full max-w-[320px] sm:max-w-[360px] lg:max-w-[380px] aspect-square mx-auto select-none">
      {/* 1. Ambient Atmospheric Light Bloom Behind Portrait */}
      <motion.div
        animate={pulseGlow}
        className="absolute -inset-6 sm:-inset-8 rounded-[3rem] bg-gradient-to-tr from-[#6652D9]/25 via-[#F0EEFF] to-[#4F8FEF]/25 blur-3xl -z-10 pointer-events-none"
      />

      {/* 2. Outer Concentric Orbital Geometry */}
      <div className="absolute -inset-3 sm:-inset-4 rounded-[2.75rem] border border-dashed border-[#6652D9]/20 animate-[spin_120s_linear_infinite] pointer-events-none" />
      <div className="absolute -inset-1 sm:-inset-2 rounded-[2.5rem] border border-[#4F8FEF]/15 pointer-events-none" />

      {/* 3. SVG Neural Network Splines & Connecting Pathways */}
      <svg
        viewBox="0 0 400 400"
        className="absolute -inset-6 w-[calc(100%+3rem)] h-[calc(100%+3rem)] pointer-events-none -z-5"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="neuralGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6652D9" stopOpacity="0.45" />
            <stop offset="50%" stopColor="#5B6FE3" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#4F8FEF" stopOpacity="0.45" />
          </linearGradient>

          <linearGradient id="neuralGrad2" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#4F8FEF" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#6652D9" stopOpacity="0.2" />
          </linearGradient>
        </defs>

        {/* Orbiting Neural Splines */}
        <path
          d="M 40 100 Q 100 25 200 25 T 360 80"
          stroke="url(#neuralGrad1)"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />
        <path
          d="M 360 320 Q 300 375 200 375 T 40 300"
          stroke="url(#neuralGrad2)"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />
        <path
          d="M 15 200 Q 35 155 55 145 T 55 255"
          stroke="url(#neuralGrad1)"
          strokeWidth="1.2"
        />
        <path
          d="M 385 200 Q 365 155 345 145 T 345 255"
          stroke="url(#neuralGrad2)"
          strokeWidth="1.2"
        />

        {/* Synaptic Nodes */}
        <circle cx="200" cy="25" r="3.5" fill="#6652D9" />
        <circle cx="360" cy="80" r="3.5" fill="#4F8FEF" />
        <circle cx="40" cy="100" r="3" fill="#5B6FE3" />
        <circle cx="200" cy="375" r="3.5" fill="#6652D9" />
        <circle cx="360" cy="320" r="3" fill="#4F8FEF" />
        <circle cx="40" cy="300" r="3" fill="#5B6FE3" />

        {/* Node Halos */}
        <circle cx="200" cy="25" r="8" stroke="#6652D9" strokeOpacity="0.3" strokeWidth="1" />
        <circle cx="200" cy="375" r="8" stroke="#6652D9" strokeOpacity="0.3" strokeWidth="1" />
      </svg>

      {/* 4. Top Floating Badge: Neural Identity Pill */}
      <motion.div
        animate={shouldReduceMotion ? {} : { y: [0, -4, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-3 left-4 sm:-top-4 sm:left-6 z-20 px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-md border border-[#E8E8F0] shadow-sm flex items-center gap-2 pointer-events-none"
      >
        <span className="w-2 h-2 rounded-full bg-[#6652D9] animate-pulse" />
        <span className="text-[11px] font-semibold text-[#17172A] tracking-wide">
          Neural Architecture &bull; Creative Systems
        </span>
      </motion.div>

      {/* 5. MAIN PORTRAIT FRAME */}
      <div className="relative z-10 w-full h-full rounded-[2.25rem] overflow-hidden bg-white border-2 border-white/90 shadow-[0_24px_50px_-12px_rgba(102,82,217,0.22)] ring-1 ring-[#6652D9]/20 group">
        {/* Real Profile Photograph — Trishitha Girijala */}
        <Image
          src={imageSrc}
          alt={altText}
          fill
          priority
          unoptimized
          sizes="(max-width: 640px) 320px, (max-width: 1024px) 360px, 380px"
          className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
        />

        {/* Subtle lower gradient for crisp text legibility without darkening facial/torso contrast */}
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#17172A]/40 via-transparent to-transparent pointer-events-none" />

        {/* Lower Inside Frosted Identity Pill */}
        <div className="absolute bottom-3 inset-x-3 sm:bottom-3.5 sm:inset-x-3.5 p-2.5 sm:p-3 rounded-2xl bg-white/95 backdrop-blur-md border border-white/80 shadow-md flex items-center justify-between pointer-events-none">
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
            </span>
            <div>
              <span className="text-xs font-bold text-[#17172A] block leading-tight">
                Trishitha Girijala
              </span>
              <span className="text-[10px] text-[#6652D9] font-medium leading-none">
                AI &amp; ML &bull; Full-Stack Developer
              </span>
            </div>
          </div>

          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-[#F0EEFF] text-[#6652D9] border border-[#6652D9]/20">
            SITE &bull; 2028
          </span>
        </div>
      </div>

      {/* 6. Floating 3D Translucent Glass Sphere (Top-Right Electric Blue) */}
      <motion.div
        animate={floatSphereTop}
        className="absolute -top-4 -right-4 sm:-top-5 sm:-right-5 w-16 h-16 sm:w-20 sm:h-20 rounded-full z-20 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 35% 30%, rgba(255,255,255,0.95) 0%, rgba(237,244,254,0.7) 40%, rgba(79,143,239,0.2) 75%, rgba(79,143,239,0.45) 100%)",
          boxShadow:
            "0 16px 32px -8px rgba(79,143,239,0.3), inset 0 -6px 14px rgba(79,143,239,0.3), inset 0 6px 12px rgba(255,255,255,0.9)",
          border: "1px solid rgba(255,255,255,0.85)",
          backdropFilter: "blur(8px)",
          WebkitBackdropFilter: "blur(8px)",
        }}
      >
        {/* Specular highlight sheen */}
        <div className="absolute top-2 left-2.5 w-5 h-3 rounded-full bg-white/85 blur-[1px] transform -rotate-45" />
      </motion.div>

      {/* 7. Floating 3D Translucent Glass Sphere (Bottom-Left Violet) */}
      <motion.div
        animate={floatSphereBottom}
        className="absolute -bottom-3 -left-3 sm:-bottom-4 sm:-left-4 w-14 h-14 sm:w-16 sm:h-16 rounded-full z-20 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 35% 30%, rgba(255,255,255,0.95) 0%, rgba(240,238,255,0.7) 40%, rgba(102,82,217,0.2) 75%, rgba(102,82,217,0.45) 100%)",
          boxShadow:
            "0 12px 24px -6px rgba(102,82,217,0.25), inset 0 -4px 10px rgba(102,82,217,0.25), inset 0 5px 10px rgba(255,255,255,0.85)",
          border: "1px solid rgba(255,255,255,0.85)",
          backdropFilter: "blur(6px)",
          WebkitBackdropFilter: "blur(6px)",
        }}
      >
        {/* Specular highlight sheen */}
        <div className="absolute top-1.5 left-2 w-4 h-2 rounded-full bg-white/80 blur-[1px] transform -rotate-45" />
      </motion.div>

      {/* 8. Micro Satellite Beads */}
      <motion.div
        animate={shouldReduceMotion ? {} : { y: [0, -5, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[35%] -left-3 w-6 h-6 rounded-full bg-white border border-[#E8E8F0] shadow-sm flex items-center justify-center z-20 pointer-events-none"
      >
        <span className="w-2 h-2 rounded-full bg-[#6652D9] animate-pulse" />
      </motion.div>

      <motion.div
        animate={shouldReduceMotion ? {} : { y: [0, 5, 0] }}
        transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
        className="absolute bottom-[35%] -right-3 w-6 h-6 rounded-full bg-white border border-[#E8E8F0] shadow-sm flex items-center justify-center z-20 pointer-events-none"
      >
        <span className="w-2 h-2 rounded-full bg-[#4F8FEF]" />
      </motion.div>
    </div>
  );
}
