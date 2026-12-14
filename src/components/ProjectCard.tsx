"use client";

import { motion } from "framer-motion";
import { Clock, ExternalLink, Eye } from "lucide-react";
import { GithubIcon } from "./SocialIcons";
import type { ProjectItem } from "@/data/projects";
import { ProjectVisual } from "./ProjectVisual";

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  onSelect: (project: ProjectItem) => void;
}

export function ProjectCard({ project, index, onSelect }: ProjectCardProps) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.05, 0.25) }}
      className="glass-card glass-card-hover group flex h-full min-w-0 flex-col justify-between rounded-3xl p-4 sm:p-5"
    >
      <div className="min-w-0">
        <ProjectVisual
          type={project.visualType}
          isLiveProject={project.isLiveProject}
          isClientProject={project.isClientProject}
        />

        <div className="mt-5 flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="break-words font-mono text-[11px] text-violet-300">
              {project.subtitle}
            </p>
            <h3 className="mt-1 break-words text-lg font-bold tracking-tight text-white group-hover:text-violet-200 transition-colors">
              {project.title}
            </h3>
          </div>
        </div>

        <p className="mt-2.5 break-words text-sm leading-relaxed text-slate-400">
          {project.description}
        </p>

        {/* Technologies / Capabilities */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-slate-300"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Card Footer Actions */}
      <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-white/10 pt-4 sm:gap-2.5">
        <button
          type="button"
          onClick={() => onSelect(project)}
          className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-xl bg-violet-600/20 border border-violet-500/35 px-3.5 py-2 text-xs font-semibold text-violet-100 transition-colors hover:bg-violet-600/35 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 cursor-pointer"
        >
          <Eye className="h-3.5 w-3.5 shrink-0" />
          View Details
        </button>

        {project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 px-3.5 py-2 text-xs font-semibold text-white shadow-[0_0_20px_rgba(16,185,129,0.28)] transition-all hover:from-emerald-500 hover:to-teal-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
          >
            <ExternalLink className="h-3.5 w-3.5 shrink-0" />
            Visit Live Website
          </a>
        ) : null}

        {project.githubUrl ? (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-violet-400/50 hover:text-white"
          >
            <GithubIcon className="h-3.5 w-3.5 shrink-0" />
            GitHub
          </a>
        ) : (
          <span className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.02] px-3 py-2 text-[11px] font-medium text-slate-400">
            <Clock className="h-3 w-3 shrink-0 text-violet-400" />
            Source Code Coming Soon
          </span>
        )}
      </div>
    </motion.article>
  );
}
