"use client";

import { useMemo, useState } from "react";
import { AnimatePresence } from "framer-motion";
import {
  PROJECTS,
  PROJECT_CATEGORIES,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/projects";
import { ProjectCard } from "./ProjectCard";
import { ProjectModal } from "./ProjectModal";
import { SectionHeading } from "./SectionHeading";

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All Projects" | ProjectCategory
  >("All Projects");
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "All Projects") return PROJECTS;
    return PROJECTS.filter((project) =>
      project.categories.includes(selectedCategory)
    );
  }, [selectedCategory]);

  return (
    <section
      id="projects"
      className="relative border-b border-white/[0.06] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured Work"
          title="Projects & Production Systems"
          description="Full-stack web platforms, live client deliveries, AI/RAG workflows, and cloud FinOps tooling."
        />

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="mt-8 flex flex-wrap items-center justify-center gap-2 sm:mt-10"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-3.5 py-2 text-xs font-semibold transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 sm:px-4 sm:text-sm ${
                  active
                    ? "bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-[0_0_24px_rgba(124,58,237,0.4)]"
                    : "border border-white/10 bg-white/[0.03] text-slate-300 hover:border-violet-500/35 hover:bg-white/[0.06] hover:text-white"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={idx}
                onSelect={setActiveProject}
              />
            ))}
          </AnimatePresence>
        </div>
      </div>

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
