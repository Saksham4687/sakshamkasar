"use client";

import { motion } from "framer-motion";
import { Download, ExternalLink, FileText } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

export function ResumeSection() {
  return (
    <section
      id="resume"
      className="relative border-b border-white/[0.06] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Resume"
          title="Curriculum Vitae"
          description="View my original formatted resume directly below or download the PDF copy."
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45 }}
          className="glass-card mx-auto mt-10 max-w-5xl overflow-hidden rounded-3xl p-4 sm:mt-12 sm:p-6"
        >
          {/* Action Toolbar */}
          <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-5 sm:flex-row sm:items-center">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-500/30 bg-violet-500/15 text-violet-300">
                <FileText className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-white">
                  {PROFILE.resumeFilename}
                </p>
                <p className="truncate text-xs text-slate-400">
                  Original 2-page PDF Resume · Saksham Kasar
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2.5 min-[380px]:grid-cols-2 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
              <a
                href={PROFILE.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-xs font-semibold text-slate-200 transition-colors hover:border-violet-400/50 hover:bg-white/[0.08] hover:text-white sm:text-sm"
              >
                <ExternalLink className="h-4 w-4 shrink-0 text-violet-300" />
                View Full Resume
              </a>
              <a
                href={PROFILE.resumePath}
                download={PROFILE.resumeFilename}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 px-5 py-2.5 text-xs font-semibold text-white shadow-[0_0_24px_rgba(124,58,237,0.4)] transition-all hover:from-violet-500 hover:to-purple-500 sm:text-sm"
              >
                <Download className="h-4 w-4 shrink-0" />
                Download Resume
              </a>
            </div>
          </div>

          {/* Embedded PDF Viewer (Single Responsive Instance) */}
          <div className="mt-5 overflow-hidden rounded-2xl border border-white/10 bg-[#0b0b12]">
            <iframe
              src={`${PROFILE.resumePath}#view=FitH`}
              title="Saksham Kasar Resume PDF"
              className="h-[380px] w-full border-0 bg-[#0b0b12] sm:h-[560px] md:h-[780px] lg:h-[820px]"
            />
            <div className="border-t border-white/10 bg-[#090910] p-4 text-center md:hidden">
              <p className="text-xs text-slate-400">
                Mobile browsers may open PDFs externally for best readability.
              </p>
              <div className="mt-3 flex flex-wrap justify-center gap-2.5">
                <a
                  href={PROFILE.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.05] px-3.5 py-2 text-xs font-semibold text-white"
                >
                  <ExternalLink className="h-3.5 w-3.5 text-violet-300" />
                  Open PDF
                </a>
                <a
                  href={PROFILE.resumePath}
                  download={PROFILE.resumeFilename}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-violet-600 px-3.5 py-2 text-xs font-semibold text-white"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
