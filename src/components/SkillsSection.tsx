"use client";

import { motion } from "framer-motion";
import {
  Brain,
  Cloud,
  Code2,
  Database,
  Layers,
  Terminal,
} from "lucide-react";
import { SKILL_CATEGORIES, type SkillCategory } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

const CATEGORY_ICONS: Record<SkillCategory["iconName"], typeof Code2> = {
  code: Code2,
  layers: Layers,
  database: Database,
  brain: Brain,
  cloud: Cloud,
  terminal: Terminal,
};

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="relative border-b border-white/[0.06] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Engineering Stack & Capabilities"
          description="Languages, frameworks, data stores, generative AI tooling, AWS cloud services, and DevOps automation."
        />

        <div className="mt-10 grid grid-cols-1 gap-5 sm:mt-12 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.iconName];
            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="glass-card glass-card-hover min-w-0 rounded-3xl p-5 sm:p-6"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-500/30 bg-violet-500/15 text-violet-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="min-w-0 break-words text-base font-bold text-white">
                    {category.title}
                  </h3>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-violet-500/40 hover:bg-violet-500/10 hover:text-white"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
