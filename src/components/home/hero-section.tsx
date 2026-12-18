"use client";

import * as React from "react";
import { useState, useRef } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionTemplate,
  useReducedMotion,
} from "framer-motion";
import { ArrowUpRight, FileText } from "lucide-react";

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const [isHeroHovered, setIsHeroHovered] = useState(false);
  const [isPortraitActive, setIsPortraitActive] = useState(false);

  // Normalized cursor (-0.5 to 0.5) & pixel position for radial cursor-follow glow
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const cursorPxX = useMotionValue(500);
  const cursorPxY = useMotionValue(300);

  const springConfig = { stiffness: 130, damping: 20, mass: 0.55 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);
  const smoothPxX = useSpring(cursorPxX, { stiffness: 180, damping: 28 });
  const smoothPxY = useSpring(cursorPxY, { stiffness: 180, damping: 28 });

  // Cursor-following subtle warm orange spotlight
  const cursorGlow = useMotionTemplate`radial-gradient(360px circle at ${smoothPxX}px ${smoothPxY}px, rgba(249, 115, 22, 0.11), transparent 72%)`;

  // Multi-depth parallax layers (disabled when reduced-motion is enabled)
  const circleX = useTransform(smoothX, [-0.5, 0.5], shouldReduceMotion ? [0, 0] : [-20, 20]);
  const circleY = useTransform(smoothY, [-0.5, 0.5], shouldReduceMotion ? [0, 0] : [-14, 14]);

  const ringX = useTransform(smoothX, [-0.5, 0.5], shouldReduceMotion ? [0, 0] : [-12, 12]);
  const ringY = useTransform(smoothY, [-0.5, 0.5], shouldReduceMotion ? [0, 0] : [-9, 9]);

  const portraitX = useTransform(smoothX, [-0.5, 0.5], shouldReduceMotion ? [0, 0] : [11, -11]);
  const portraitY = useTransform(smoothY, [-0.5, 0.5], shouldReduceMotion ? [0, 0] : [9, -9]);
  const portraitRotateX = useTransform(smoothY, [-0.5, 0.5], shouldReduceMotion ? [0, 0] : [4, -4]);
  const portraitRotateY = useTransform(smoothX, [-0.5, 0.5], shouldReduceMotion ? [0, 0] : [-5, 5]);

  const doodleOuterX = useTransform(smoothX, [-0.5, 0.5], shouldReduceMotion ? [0, 0] : [-28, 28]);
  const doodleOuterY = useTransform(smoothY, [-0.5, 0.5], shouldReduceMotion ? [0, 0] : [-22, 22]);
  const doodleCounterX = useTransform(smoothX, [-0.5, 0.5], shouldReduceMotion ? [0, 0] : [20, -20]);
  const doodleCounterY = useTransform(smoothY, [-0.5, 0.5], shouldReduceMotion ? [0, 0] : [16, -16]);
  const doodleTilt = useTransform(smoothX, [-0.5, 0.5], shouldReduceMotion ? [0, 0] : [-8, 8]);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (shouldReduceMotion || !heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const relX = e.clientX - rect.left;
    const relY = e.clientY - rect.top;
    cursorPxX.set(relX);
    cursorPxY.set(relY);
    mouseX.set(relX / rect.width - 0.5);
    mouseY.set(relY / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    setIsHeroHovered(false);
    setIsPortraitActive(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  const isInteractive = isHeroHovered || isPortraitActive;

  return (
    <section
      ref={heroRef}
      id="home"
      onPointerMove={handlePointerMove}
      onMouseEnter={() => setIsHeroHovered(true)}
      onMouseLeave={handleMouseLeave}
      className="relative pt-8 sm:pt-12 pb-0 bg-white text-[#171717] scroll-mt-20 overflow-hidden"
    >
      {/* Subtle Cursor-Following Orange Ambient Spotlight (desktop pointer only) */}
      {!shouldReduceMotion && (
        <motion.div
          style={{ background: cursorGlow }}
          animate={{ opacity: isHeroHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          className="hidden sm:block absolute inset-0 pointer-events-none z-0"
          aria-hidden="true"
        />
      )}

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
        {/* 1. Minimal "Hello!" Speech Bubble Pill with Hand-Drawn Orange Accent */}
        <div className="relative inline-flex items-center justify-center mb-4">
          <span className="px-5 py-1.5 rounded-full border border-slate-800 bg-white text-xs sm:text-sm font-semibold text-slate-900 shadow-2xs">
            Hello!
          </span>
          <motion.svg
            viewBox="0 0 36 36"
            fill="none"
            animate={{
              rotate: isInteractive && !shouldReduceMotion ? 8 : 0,
              scale: isInteractive && !shouldReduceMotion ? 1.12 : 1,
            }}
            transition={{ duration: 0.3 }}
            className="w-7 h-7 -mt-6 -ml-1 text-[#F97316] pointer-events-none"
            aria-hidden="true"
          >
            <path
              d="M8 24L13 13M17 25L26 17M20 30L31 28"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </motion.svg>
        </div>

        {/* 2. Prominent Centered Name & Minimal Professional Identity */}
        <h1 className="text-3xl sm:text-5xl lg:text-[56px] font-extrabold tracking-tight text-[#171717] leading-[1.1] mb-2">
          I&apos;m{" "}
          <span className="text-[#F97316]">TRISHITHA GIRIJALA</span>
        </h1>

        <p className="text-lg sm:text-2xl lg:text-[28px] font-bold text-slate-800 tracking-tight mb-2">
          AI &amp; ML <span className="text-[#F97316]">|</span> Full-Stack Developer
        </p>

        <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto mb-6 sm:mb-8">
          B.Tech CSE undergraduate crafting practical full-stack web and applied AI applications.
        </p>

        {/* 3. Centered Portrait Composition + Orange Circle + Doodles + 3D Parallax */}
        <div
          onMouseEnter={() => setIsPortraitActive(true)}
          onMouseLeave={() => setIsPortraitActive(false)}
          onClick={() => setIsPortraitActive((prev) => !prev)}
          style={{ perspective: 900 }}
          className="relative w-full max-w-[540px] flex flex-col items-center justify-end pt-4 pb-0 cursor-pointer select-none"
          role="region"
          aria-label="Interactive hero portrait"
        >
          {/* Soft Outer Orange Halo (flows naturally around portrait composition) */}
          <motion.div
            style={{ x: circleX, y: circleY }}
            animate={{
              scale: isInteractive && !shouldReduceMotion ? 1.07 : 1,
              opacity: isInteractive ? 0.45 : 0.3,
            }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="absolute -bottom-24 sm:-bottom-28 w-[360px] h-[360px] sm:w-[500px] sm:h-[500px] rounded-full bg-orange-400/40 blur-2xl pointer-events-none"
            aria-hidden="true"
          />

          {/* Large Soft Orange Gradient Circle Behind & Around Portrait */}
          <motion.div
            style={{
              x: circleX,
              y: circleY,
              background:
                "radial-gradient(circle at 50% 42%, #FDBA74 0%, #FB852A 46%, #F97316 80%, #EA580C 100%)",
            }}
            animate={{
              scale: isInteractive && !shouldReduceMotion ? 1.04 : 1,
            }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="absolute -bottom-24 sm:-bottom-28 w-[330px] h-[330px] sm:w-[460px] sm:h-[460px] rounded-full pointer-events-none shadow-xl"
            aria-hidden="true"
          />

          {/* Secondary Dashed Accent Ring (expands & rotates gently on hover) */}
          <motion.div
            style={{ x: ringX, y: ringY, rotate: doodleTilt }}
            animate={{
              opacity: isInteractive ? 0.6 : 0.22,
              scale: isInteractive && !shouldReduceMotion ? 1.08 : 1.02,
            }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="absolute -bottom-24 sm:-bottom-28 w-[348px] h-[348px] sm:w-[484px] sm:h-[484px] rounded-full border-2 border-dashed border-orange-400 pointer-events-none"
            aria-hidden="true"
          />

          {/* Hand-Drawn Decorative Doodles (Layer 1: Outer Parallax) */}
          <motion.div
            style={{ x: doodleOuterX, y: doodleOuterY, rotate: doodleTilt }}
            className="absolute inset-0 pointer-events-none z-20"
            aria-hidden="true"
          >
            {/* Top-Left Curved Arrow & Sparkle */}
            <motion.svg
              viewBox="0 0 100 100"
              fill="none"
              animate={{
                opacity: isInteractive ? 1 : 0.5,
                scale: isInteractive && !shouldReduceMotion ? 1.08 : 1,
              }}
              transition={{ duration: 0.35 }}
              className="absolute top-2 left-2 sm:top-4 sm:left-4 w-16 h-16 sm:w-20 sm:h-20"
            >
              <path
                d="M22 76C16 52 24 28 48 20C58 17 68 20 74 26"
                stroke="#F97316"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <path
                d="M65 16L75 27L60 29"
                stroke="#F97316"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M18 22L21 14L24 22L32 25L24 28L21 36L18 28L10 25L18 22Z"
                fill="#F97316"
              />
            </motion.svg>

            {/* Bottom-Left Heart & Squiggle */}
            <motion.svg
              viewBox="0 0 85 85"
              fill="none"
              animate={{
                opacity: isInteractive ? 1 : 0.2,
                scale: isInteractive && !shouldReduceMotion ? 1.1 : 0.88,
                y: isInteractive && !shouldReduceMotion ? -6 : 0,
              }}
              transition={{ duration: 0.35 }}
              className="absolute bottom-24 left-1 sm:bottom-28 sm:left-0 w-14 h-14 sm:w-16 sm:h-16"
            >
              <path
                d="M34 50C34 50 16 38 16 25C16 18.8 21 14 26.5 14C30 14 32.8 16 34 18.5C35.2 16 38 14 41.5 14C47 14 52 18.8 52 25C52 38 34 50 34 50Z"
                stroke="#F97316"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="#FFF7ED"
              />
              <path
                d="M12 65C20 59 28 68 36 62C44 56 52 65 60 59"
                stroke="#171717"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </motion.svg>
          </motion.div>

          {/* Hand-Drawn Decorative Doodles (Layer 2: Counter-Parallax) */}
          <motion.div
            style={{ x: doodleCounterX, y: doodleCounterY }}
            className="absolute inset-0 pointer-events-none z-20"
            aria-hidden="true"
          >
            {/* Top-Right Hand-Drawn Star & Sparkle Dots */}
            <motion.svg
              viewBox="0 0 90 90"
              fill="none"
              animate={{
                opacity: isInteractive ? 1 : 0.45,
                scale: isInteractive && !shouldReduceMotion ? 1.14 : 0.96,
              }}
              transition={{ duration: 0.35 }}
              className="absolute top-0 right-2 sm:top-2 sm:right-6 w-16 h-16 sm:w-20 sm:h-20"
            >
              <path
                d="M44 14L49 28L64 28L52 37L56 51L44 42L32 51L36 37L24 28L39 28L44 14Z"
                stroke="#171717"
                strokeWidth="2.3"
                strokeLinejoin="round"
                fill="#FFEDD5"
              />
              <circle cx="70" cy="54" r="3" fill="#F97316" />
              <circle cx="60" cy="64" r="2.2" fill="#F97316" />
            </motion.svg>

            {/* Bottom-Right Dashed Curve & Sparkle (Revealed on Hover/Tap) */}
            <motion.svg
              viewBox="0 0 85 85"
              fill="none"
              animate={{
                opacity: isInteractive ? 1 : 0,
                scale: isInteractive && !shouldReduceMotion ? 1.05 : 0.78,
              }}
              transition={{ duration: 0.3 }}
              className="absolute bottom-24 right-2 sm:bottom-28 sm:right-2 w-14 h-14 sm:w-16 sm:h-16"
            >
              <path
                d="M16 62C30 58 46 46 54 28"
                stroke="#171717"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeDasharray="4 5"
              />
              <path
                d="M58 14L61 21L68 24L61 27L58 34L55 27L48 24L55 21L58 14Z"
                fill="#F97316"
              />
            </motion.svg>
          </motion.div>

          {/* Seamlessly Integrated Portrait with Transparent Background & Soft Bottom Feather */}
          <motion.div
            style={{
              x: portraitX,
              y: portraitY,
              rotateX: portraitRotateX,
              rotateY: portraitRotateY,
              WebkitMaskImage:
                "linear-gradient(to bottom, #000000 82%, rgba(0,0,0,0.85) 92%, transparent 100%)",
              maskImage:
                "linear-gradient(to bottom, #000000 82%, rgba(0,0,0,0.85) 92%, transparent 100%)",
            }}
            className="relative z-10 w-[340px] sm:w-[470px] lg:w-[530px] h-[300px] sm:h-[385px] lg:h-[425px] will-change-transform drop-shadow-[0_14px_26px_rgba(124,45,18,0.22)]"
          >
            <Image
              src="/images/trishitha-profile-hero.png"
              alt="Trishitha Girijala — Brown T-shirt profile portrait"
              fill
              priority
              unoptimized
              sizes="(max-width: 640px) 340px, (max-width: 1024px) 470px, 530px"
              className="object-cover object-[52%_14%]"
            />
          </motion.div>

          {/* Subtle Bottom Orange Ambient Wrap (flows gently around lower torso for cohesive integration) */}
          <div
            className="absolute bottom-0 inset-x-0 h-20 sm:h-24 bg-gradient-to-t from-[#FB852A]/55 via-[#FB852A]/15 to-transparent pointer-events-none z-20"
            aria-hidden="true"
          />

          {/* Floating Glass-Effect Button Container Near Bottom Center of Portrait */}
          <motion.div
            animate={{
              opacity: isInteractive ? 1 : 0.92,
              y: isInteractive && !shouldReduceMotion ? -4 : 0,
              scale: isInteractive && !shouldReduceMotion ? 1.03 : 1,
            }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 z-30 flex items-center gap-1.5 sm:gap-2 p-1.5 rounded-full bg-white/30 backdrop-blur-md border border-white/50 shadow-xl whitespace-nowrap"
          >
            <a
              href="#projects"
              onClick={(e) => {
                e.stopPropagation();
                e.preventDefault();
                const el = document.getElementById("projects");
                if (el) el.scrollIntoView({ behavior: shouldReduceMotion ? "auto" : "smooth" });
              }}
              className="inline-flex items-center gap-1 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-[#F97316] hover:bg-orange-600 text-white text-xs sm:text-sm font-semibold transition-colors shadow-sm"
            >
              <span>View Projects</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-[#171717]/80 hover:bg-[#171717] text-white text-xs sm:text-sm font-semibold transition-colors"
            >
              <FileText className="w-3.5 h-3.5 text-[#F97316]" />
              <span>View Resume</span>
            </a>
          </motion.div>
        </div>

        {/* Subtle Mobile Touch Hint (< sm screens) */}
        <p className="sm:hidden text-[11px] font-medium text-slate-500 mt-2 mb-4">
          {isPortraitActive ? "Tap portrait again to reset effects" : "Tap portrait to animate doodles"}
        </p>
      </div>
    </section>
  );
}
