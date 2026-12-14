"use client";

import {
  Activity,
  Award,
  CheckCircle2,
  CloudCog,
  FileText,
  GitPullRequest,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  TrendingDown,
  Workflow,
} from "lucide-react";
import type { ProjectVisualType } from "@/data/projects";

interface ProjectVisualProps {
  type: ProjectVisualType;
  isLiveProject?: boolean;
  isClientProject?: boolean;
}

export function ProjectVisual({
  type,
  isLiveProject,
  isClientProject,
}: ProjectVisualProps) {
  return (
    <div className="relative min-h-[180px] sm:h-48 w-full overflow-hidden rounded-2xl border border-white/10 bg-[#080812] p-3 sm:p-4">
      {/* Background gradient accent per project */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -inset-4 opacity-40 blur-2xl ${
          type === "pdf-converter"
            ? "bg-gradient-to-br from-violet-600/35 via-indigo-600/20 to-transparent"
            : type === "nda-cds-portal"
            ? "bg-gradient-to-br from-emerald-500/30 via-violet-600/25 to-transparent"
            : type === "hot-crunch-foods"
            ? "bg-gradient-to-br from-amber-500/30 via-orange-600/20 to-violet-600/20"
            : type === "log-triage"
            ? "bg-gradient-to-br from-fuchsia-600/30 via-violet-600/25 to-transparent"
            : type === "pr-gatekeeper"
            ? "bg-gradient-to-br from-cyan-500/25 via-violet-600/30 to-transparent"
            : type === "cloud-finops"
            ? "bg-gradient-to-br from-purple-600/35 via-emerald-500/20 to-transparent"
            : "bg-gradient-to-br from-violet-500/35 via-pink-500/20 to-transparent"
        }`}
      />

      {/* Top status bar */}
      <div className="relative z-10 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-white/25" />
          <span className="h-2 w-2 rounded-full bg-white/20" />
          <span className="h-2 w-2 rounded-full bg-white/15" />
        </div>
        {isLiveProject ? (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-500/20 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-emerald-300 uppercase shadow-[0_0_16px_rgba(16,185,129,0.3)]">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            LIVE PROJECT
          </span>
        ) : isClientProject ? (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-amber-500/15 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-amber-200 uppercase">
            CLIENT PROJECT
          </span>
        ) : (
          <span className="font-mono text-[10px] text-slate-400">
            architecture.preview
          </span>
        )}
      </div>

      {/* Distinct Illustration Body */}
      <div className="relative z-10 mt-3.5 flex min-h-[112px] items-center justify-center sm:mt-4 sm:h-[116px]">
        {type === "pdf-converter" && (
          <div className="flex w-full min-w-0 items-center justify-between gap-2 rounded-xl border border-white/10 bg-black/40 p-2.5 backdrop-blur-sm sm:p-3">
            <div className="flex shrink-0 flex-col items-center rounded-lg border border-rose-500/30 bg-rose-500/10 px-2.5 py-1.5 sm:px-3 sm:py-2">
              <FileText className="h-4 w-4 text-rose-300 sm:h-5 sm:w-5" />
              <span className="mt-1 font-mono text-[10px] font-semibold text-rose-200">
                .PDF
              </span>
            </div>
            <div className="min-w-0 flex-1 px-1">
              <div className="flex items-center justify-between font-mono text-[10px] text-violet-300">
                <span className="truncate">Converting</span>
                <span className="shrink-0">100%</span>
              </div>
              <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-full rounded-full bg-gradient-to-r from-violet-500 to-purple-400" />
              </div>
              <p className="mt-1.5 truncate text-center text-[10px] text-slate-400">
                Validated · Ready for Download
              </p>
            </div>
            <div className="flex shrink-0 flex-col items-center rounded-lg border border-sky-500/30 bg-sky-500/10 px-2.5 py-1.5 sm:px-3 sm:py-2">
              <FileText className="h-4 w-4 text-sky-300 sm:h-5 sm:w-5" />
              <span className="mt-1 font-mono text-[10px] font-semibold text-sky-200">
                .DOCX
              </span>
            </div>
          </div>
        )}

        {type === "nda-cds-portal" && (
          <div className="w-full space-y-2 rounded-xl border border-white/10 bg-black/45 p-3 backdrop-blur-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Award className="h-4 w-4 text-emerald-400" />
                <span className="text-xs font-semibold text-white">
                  ndacds.in · Mock Exam
                </span>
              </div>
              <span className="font-mono text-[10px] text-emerald-300">
                Auto-Eval
              </span>
            </div>
            <div className="grid grid-cols-3 gap-1.5 pt-1">
              <div className="rounded-lg border border-white/10 bg-white/[0.04] p-1.5 text-center">
                <p className="font-mono text-[11px] font-bold text-white">
                  MCQs
                </p>
                <p className="text-[9px] text-slate-400">Generated</p>
              </div>
              <div className="rounded-lg border border-emerald-500/25 bg-emerald-500/10 p-1.5 text-center">
                <p className="font-mono text-[11px] font-bold text-emerald-300">
                  Rank #1
                </p>
                <p className="text-[9px] text-slate-400">Leaderboard</p>
              </div>
              <div className="rounded-lg border border-violet-500/25 bg-violet-500/10 p-1.5 text-center">
                <p className="font-mono text-[11px] font-bold text-violet-200">
                  Admin
                </p>
                <p className="text-[9px] text-slate-400">Portal UI</p>
              </div>
            </div>
          </div>
        )}

        {type === "hot-crunch-foods" && (
          <div className="w-full space-y-2.5 rounded-xl border border-white/10 bg-black/45 p-3 backdrop-blur-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShoppingBag className="h-4 w-4 text-amber-400" />
                <span className="text-xs font-semibold text-white">
                  Hot Crunch Storefront
                </span>
              </div>
              <span className="rounded-md bg-amber-500/20 px-2 py-0.5 font-mono text-[10px] text-amber-300">
                Cart (3)
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {["Snacks", "Combos", "Checkout"].map((item, idx) => (
                <div
                  key={item}
                  className={`rounded-lg border p-2 text-center ${
                    idx === 2
                      ? "border-amber-400/35 bg-amber-500/15 text-amber-200"
                      : "border-white/10 bg-white/[0.04] text-slate-300"
                  }`}
                >
                  <p className="text-[10px] font-medium">{item}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {type === "log-triage" && (
          <div className="w-full min-w-0 space-y-1.5 rounded-xl border border-white/10 bg-black/55 p-2.5 font-mono text-[10px] backdrop-blur-sm sm:p-3">
            <div className="flex items-center justify-between gap-2 text-violet-300">
              <span className="inline-flex min-w-0 items-center gap-1.5">
                <Activity className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">10k+ logs/min stream</span>
              </span>
              <span className="shrink-0 text-emerald-300">-65% tokens</span>
            </div>
            <div className="truncate rounded bg-white/[0.04] px-2 py-1 text-slate-300">
              [VECTOR] Clustered 42 duplicate TypeErrors
            </div>
            <div className="flex min-w-0 items-center gap-1.5 rounded bg-violet-500/15 px-2 py-1 text-violet-200">
              <Sparkles className="h-3 w-3 shrink-0 text-violet-400" />
              <span className="truncate">AI RCA: Null guard on tenantCtx</span>
            </div>
          </div>
        )}

        {type === "pr-gatekeeper" && (
          <div className="w-full min-w-0 space-y-2 rounded-xl border border-white/10 bg-black/50 p-2.5 backdrop-blur-sm sm:p-3">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex min-w-0 items-center gap-1.5 font-mono text-[11px] text-cyan-300">
                <GitPullRequest className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">PR #142 · Webhook</span>
              </span>
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] text-emerald-300">
                <ShieldCheck className="h-3 w-3" />
                RAG Review
              </span>
            </div>
            <div className="space-y-1 font-mono text-[10px]">
              <div className="truncate rounded bg-rose-500/15 px-2 py-0.5 text-rose-200">
                - req.query.id direct interpolation
              </div>
              <div className="truncate rounded bg-emerald-500/15 px-2 py-0.5 text-emerald-200">
                + Sanitized parameterized lookup
              </div>
            </div>
          </div>
        )}

        {type === "cloud-finops" && (
          <div className="w-full space-y-2 rounded-xl border border-white/10 bg-black/50 p-3 backdrop-blur-sm">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-white">
                <CloudCog className="h-3.5 w-3.5 text-violet-400" />
                AWS Telemetry
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-[10px] text-emerald-300">
                <TrendingDown className="h-3 w-3" />
                25%+ savings
              </span>
            </div>
            <div className="flex h-12 items-end gap-1.5 pt-1">
              {[78, 92, 68, 54, 42, 34, 28].map((height, idx) => (
                <div
                  key={idx}
                  style={{ height: `${height}%` }}
                  className={`flex-1 rounded-t ${
                    idx > 3
                      ? "bg-gradient-to-t from-emerald-600/80 to-emerald-400/80"
                      : "bg-gradient-to-t from-violet-600/70 to-purple-400/70"
                  }`}
                />
              ))}
            </div>
          </div>
        )}

        {type === "workflow-engine" && (
          <div className="flex w-full min-w-0 items-center justify-between gap-1 rounded-xl border border-white/10 bg-black/50 p-2.5 backdrop-blur-sm sm:gap-1.5 sm:p-3">
            <div className="shrink-0 rounded-lg border border-white/15 bg-white/[0.05] px-2 py-1.5 text-center sm:px-2.5 sm:py-2">
              <Workflow className="mx-auto h-3.5 w-3.5 text-sky-300" />
              <p className="mt-1 font-mono text-[9px] text-slate-200">Webhook</p>
            </div>
            <div className="h-px flex-1 bg-gradient-to-r from-sky-400/60 to-violet-400/80" />
            <div className="shrink-0 rounded-lg border border-violet-500/40 bg-violet-500/20 px-2 py-1.5 text-center sm:px-2.5 sm:py-2">
              <Sparkles className="mx-auto h-3.5 w-3.5 text-violet-300" />
              <p className="mt-1 font-mono text-[9px] text-violet-100">AI Node</p>
            </div>
            <div className="h-px flex-1 bg-gradient-to-r from-violet-400/80 to-emerald-400/60" />
            <div className="shrink-0 rounded-lg border border-emerald-500/35 bg-emerald-500/15 px-2 py-1.5 text-center sm:px-2.5 sm:py-2">
              <CheckCircle2 className="mx-auto h-3.5 w-3.5 text-emerald-300" />
              <p className="mt-1 font-mono text-[9px] text-emerald-200">
                BullMQ
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
