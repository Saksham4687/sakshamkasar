"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Clock, ExternalLink, X } from "lucide-react";
import { GithubIcon } from "./SocialIcons";
import type { ProjectItem } from "@/data/projects";
import { ProjectVisual } from "./ProjectVisual";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/75 p-3 backdrop-blur-md sm:p-4"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="glass-card relative max-h-[92dvh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-violet-500/30 bg-[#0b0b14] p-5 sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute top-5 right-5 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 transition-colors hover:border-violet-400/50 hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="pr-10">
              <div className="flex flex-wrap items-center gap-2">
                {project.categories.map((cat) => (
                  <span
                    key={cat}
                    className="rounded-full border border-violet-500/30 bg-violet-500/10 px-2.5 py-0.5 text-[11px] font-medium text-violet-200"
                  >
                    {cat}
                  </span>
                ))}
              </div>
              <h3
                id="project-modal-title"
                className="mt-3 break-words text-xl font-bold text-white sm:text-2xl"
              >
                {project.title}
              </h3>
              <p className="mt-1 font-mono text-xs text-violet-300">
                {project.subtitle}
              </p>
            </div>

            <div className="mt-5">
              <ProjectVisual
                type={project.visualType}
                isLiveProject={project.isLiveProject}
                isClientProject={project.isClientProject}
              />
            </div>

            <p className="mt-5 text-sm leading-relaxed text-slate-300 sm:text-base">
              {project.description}
            </p>

            <div className="mt-6">
              <h4 className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                Key Features &amp; Engineering Highlights
              </h4>
              <ul className="mt-3 space-y-2.5">
                {project.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-sm text-slate-200"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-violet-400" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6">
              <h4 className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                Technologies &amp; Stack
              </h4>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:from-emerald-500 hover:to-teal-500"
                >
                  <ExternalLink className="h-4 w-4" />
                  Visit Live Website
                </a>
              ) : null}

              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.05] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:border-violet-400/50"
                >
                  <GithubIcon className="h-4 w-4" />
                  View Source on GitHub
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-xs font-medium text-slate-300">
                  <Clock className="h-4 w-4 text-violet-400" />
                  Source Code Coming Soon
                </span>
              )}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
