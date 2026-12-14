"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Download,
  Mail,
  MapPin,
  Sparkles,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./SocialIcons";
import { PROFILE } from "@/data/portfolio";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-white/[0.06] pt-10 pb-16 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-32"
    >
      {/* Ambient Background Layers */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid-pattern absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_30%,#000_50%,transparent_100%)]" />
        <motion.div
          animate={{
            scale: [1, 1.08, 1],
            opacity: [0.32, 0.46, 0.32],
          }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-36 left-1/4 h-[440px] w-[440px] -translate-x-1/2 rounded-full bg-violet-600/25 blur-[130px]"
        />
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.22, 0.35, 0.22],
          }}
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
          className="absolute top-24 right-1/6 h-[380px] w-[380px] rounded-full bg-purple-500/20 blur-[130px]"
        />
      </div>

      <div className="mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Intro & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="min-w-0 lg:col-span-7"
          >
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
              <span className="inline-flex max-w-full items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1.5 text-[11px] font-medium text-violet-200 sm:px-3.5 sm:text-xs">
                <Sparkles className="h-3.5 w-3.5 shrink-0 text-violet-400" />
                <span className="truncate">{PROFILE.title}</span>
              </span>
              <span className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[11px] text-slate-300 sm:text-xs">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-violet-400" />
                <span className="truncate">{PROFILE.location}</span>
              </span>
            </div>

            <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-white min-[400px]:text-4xl sm:mt-6 sm:text-5xl lg:text-6xl 2xl:text-7xl">
              Hi, I&apos;m{" "}
              <span className="text-gradient-violet">{PROFILE.name}</span>
            </h1>

            <p className="mt-4 text-lg font-semibold leading-snug text-slate-200 sm:text-2xl">
              {PROFILE.heroIntro}
            </p>

            <p className="mt-3.5 max-w-2xl text-sm leading-relaxed text-slate-400 sm:mt-4 sm:text-lg">
              {PROFILE.heroDescription}
            </p>

            {/* Primary Action Buttons */}
            <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
              <a
                href="#projects"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 px-5 py-3.5 text-sm font-semibold text-white shadow-[0_0_30px_rgba(124,58,237,0.42)] transition-all duration-200 hover:from-violet-500 hover:to-purple-500 hover:shadow-[0_0_38px_rgba(139,92,246,0.6)] focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 sm:w-auto sm:px-6"
              >
                Explore My Projects
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>

              <div className="grid grid-cols-1 gap-3 min-[380px]:grid-cols-2 sm:flex sm:flex-wrap sm:gap-3.5">
                <a
                  href={PROFILE.resumePath}
                  download={PROFILE.resumeFilename}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-violet-500/35 bg-violet-500/10 px-4 py-3.5 text-sm font-semibold text-violet-100 transition-all duration-200 hover:border-violet-400/60 hover:bg-violet-500/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 sm:px-5"
                >
                  <Download className="h-4 w-4 shrink-0 text-violet-300" />
                  <span>Download Resume</span>
                </a>

                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3.5 text-sm font-semibold text-slate-200 transition-all duration-200 hover:border-white/25 hover:bg-white/[0.08] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 sm:px-5"
                >
                  Contact Me
                </a>
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-7 flex flex-wrap items-center gap-2.5 pt-2 sm:mt-8 sm:gap-3">
              <span className="text-xs font-medium tracking-wider text-slate-500 uppercase">
                Connect
              </span>
              <span className="hidden h-4 w-px bg-white/10 sm:inline-block" aria-hidden="true" />
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-violet-500/40 hover:bg-violet-500/10 hover:text-white"
              >
                <LinkedinIcon className="h-4 w-4 shrink-0 text-violet-400" />
                LinkedIn
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-violet-500/40 hover:bg-violet-500/10 hover:text-white"
              >
                <GithubIcon className="h-4 w-4 shrink-0 text-violet-400" />
                GitHub
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex max-w-full items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-violet-500/40 hover:bg-violet-500/10 hover:text-white"
              >
                <Mail className="h-4 w-4 shrink-0 text-violet-400" />
                <span className="truncate">{PROFILE.email}</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Uploaded Passport Photograph inside Glassmorphic Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
            className="min-w-0 lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[300px] sm:max-w-[350px] lg:max-w-[380px]">
              {/* Violet aura behind portrait card */}
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-violet-600/35 via-purple-500/20 to-fuchsia-500/25 blur-2xl"
              />

              <div className="glass-card relative overflow-hidden rounded-3xl p-3.5 sm:p-5">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0d0d16]">
                  <Image
                    src={PROFILE.photoPath}
                    alt="Saksham Kasar — Full-Stack & Cloud Software Engineer"
                    fill
                    priority
                    sizes="(max-width: 640px) 280px, (max-width: 1024px) 340px, 380px"
                    className="object-cover object-top"
                  />
                  {/* Subtle bottom gradient for cohesive dark integration */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#06060b]/95 via-[#06060b]/45 to-transparent"
                  />
                  <div className="absolute inset-x-2.5 bottom-2.5 flex flex-wrap items-center justify-between gap-1.5 rounded-xl border border-white/10 bg-[#080810]/85 px-3 py-2 backdrop-blur-md sm:inset-x-3 sm:bottom-3 sm:px-3.5 sm:py-2.5">
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-white">
                        {PROFILE.name}
                      </p>
                      <p className="truncate text-[10px] text-violet-300 sm:text-[11px]">
                        Founder · Rivexta Technologies
                      </p>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-300 sm:px-2.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      Open to Roles
                    </span>
                  </div>
                </div>

                {/* Compact Engineering Snapshot */}
                <div className="mt-3.5 grid grid-cols-3 gap-1.5 text-center sm:mt-4 sm:gap-2">
                  <div className="min-w-0 rounded-xl border border-white/[0.06] bg-white/[0.02] px-1.5 py-2 sm:px-2 sm:py-2.5">
                    <p className="font-mono text-[11px] font-bold text-violet-300 sm:text-xs">
                      82%
                    </p>
                    <p className="mt-0.5 truncate text-[10px] text-slate-400">
                      AWS Cost Cut
                    </p>
                  </div>
                  <div className="min-w-0 rounded-xl border border-white/[0.06] bg-white/[0.02] px-1.5 py-2 sm:px-2 sm:py-2.5">
                    <p className="font-mono text-[11px] font-bold text-violet-300 sm:text-xs">
                      Full-Stack
                    </p>
                    <p className="mt-0.5 truncate text-[10px] text-slate-400">
                      Core Stack
                    </p>
                  </div>
                  <div className="min-w-0 rounded-xl border border-white/[0.06] bg-white/[0.02] px-1.5 py-2 sm:px-2 sm:py-2.5">
                    <p className="font-mono text-[11px] font-bold text-violet-300 sm:text-xs">
                      7+
                    </p>
                    <p className="mt-0.5 truncate text-[10px] text-slate-400">
                      Key Projects
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
