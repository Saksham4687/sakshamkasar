"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./SocialIcons";
import { PROFILE } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string; // honeypot
}

type SubmitStatus =
  | { type: "idle" }
  | { type: "submitting" }
  | { type: "success"; message: string }
  | { type: "error"; message: string; showMailtoFallback?: boolean };

export function ContactSection() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
    website: "",
  });
  const [status, setStatus] = useState<SubmitStatus>({ type: "idle" });

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      form.subject.trim() || "Portfolio Inquiry"
    );
    const body = encodeURIComponent(
      `Hi Saksham,\n\nName: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
    );
    return `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (form.name.trim().length < 2) {
      setStatus({
        type: "error",
        message: "Please enter your name (at least 2 characters).",
      });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setStatus({
        type: "error",
        message: "Please enter a valid email address.",
      });
      return;
    }

    if (form.subject.trim().length < 3) {
      setStatus({
        type: "error",
        message: "Please enter a subject (at least 3 characters).",
      });
      return;
    }

    if (form.message.trim().length < 10) {
      setStatus({
        type: "error",
        message: "Please enter a message (at least 10 characters).",
      });
      return;
    }

    setStatus({ type: "submitting" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        code?: string;
        message?: string;
      };

      if (response.ok && data.ok) {
        setStatus({
          type: "success",
          message:
            data.message ||
            "Your message has been delivered to Saksham Kasar.",
        });
        setForm({
          name: "",
          email: "",
          subject: "",
          message: "",
          website: "",
        });
        return;
      }

      setStatus({
        type: "error",
        message:
          data.message ||
          "Your message could not be sent automatically. Please use the email option below.",
        showMailtoFallback:
          data.code === "EMAIL_NOT_CONFIGURED" || response.status >= 500,
      });
    } catch {
      setStatus({
        type: "error",
        message:
          "Network error while sending your message. Please verify your connection or email directly.",
        showMailtoFallback: true,
      });
    }
  };

  return (
    <section id="contact" className="relative py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Let's Build Something Impactful"
          description="Open to software engineering roles, cloud & AI collaborations, and product consulting."
        />

        <div className="mt-10 grid gap-6 sm:mt-12 sm:gap-8 lg:grid-cols-12">
          {/* Contact Information Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="glass-card flex min-w-0 flex-col justify-between rounded-3xl p-5 sm:p-8 lg:col-span-5"
          >
            <div>
              <h3 className="text-xl font-bold text-white">
                Direct Contact Details
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Reach out directly via email or connect on LinkedIn and GitHub.
              </p>

              <div className="mt-7 space-y-4">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-colors hover:border-violet-500/40 hover:bg-violet-500/10"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-500/30 bg-violet-500/15 text-violet-300">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-slate-400">Email</p>
                    <p className="truncate text-sm font-semibold text-white">
                      {PROFILE.email}
                    </p>
                  </div>
                </a>

                <div className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-500/30 bg-violet-500/15 text-violet-300">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Location</p>
                    <p className="text-sm font-semibold text-white">
                      {PROFILE.location}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 border-t border-white/10 pt-6">
              <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                Social Profiles
              </p>
              <div className="mt-3 flex flex-wrap gap-3">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-xs font-semibold text-slate-200 transition-colors hover:border-violet-500/45 hover:bg-violet-500/15 hover:text-white"
                >
                  <LinkedinIcon className="h-4 w-4 text-violet-400" />
                  LinkedIn
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-xs font-semibold text-slate-200 transition-colors hover:border-violet-500/45 hover:bg-violet-500/15 hover:text-white"
                >
                  <GithubIcon className="h-4 w-4 text-violet-400" />
                  GitHub
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-xs font-semibold text-slate-200 transition-colors hover:border-violet-500/45 hover:bg-violet-500/15 hover:text-white"
                >
                  <Mail className="h-4 w-4 text-violet-400" />
                  Email
                </a>
              </div>
            </div>
          </motion.div>

          {/* Contact Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="glass-card min-w-0 rounded-3xl p-5 sm:p-8 lg:col-span-7"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {/* Honeypot field */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, website: e.target.value }))
                  }
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold tracking-wide text-slate-300 uppercase"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    placeholder="Your full name"
                    value={form.name}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, name: e.target.value }))
                    }
                    className="mt-2 w-full rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-violet-500 focus:bg-white/[0.06] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold tracking-wide text-slate-300 uppercase"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, email: e.target.value }))
                    }
                    className="mt-2 w-full rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-violet-500 focus:bg-white/[0.06] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold tracking-wide text-slate-300 uppercase"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  placeholder="Role opportunity, project collaboration, or inquiry"
                  value={form.subject}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, subject: e.target.value }))
                  }
                  className="mt-2 w-full rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-violet-500 focus:bg-white/[0.06] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold tracking-wide text-slate-300 uppercase"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  placeholder="Tell me about your team, project, or how I can help..."
                  value={form.message}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, message: e.target.value }))
                  }
                  className="mt-2 w-full resize-y rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-violet-500 focus:bg-white/[0.06] focus:outline-none"
                />
              </div>

              {/* Honest Delivery Status Feedback */}
              {status.type === "success" ? (
                <div
                  role="status"
                  className="flex items-start gap-3 rounded-2xl border border-emerald-500/35 bg-emerald-500/10 p-4 text-sm text-emerald-200"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                  <span>{status.message}</span>
                </div>
              ) : null}

              {status.type === "error" ? (
                <div
                  role="alert"
                  className="rounded-2xl border border-amber-500/35 bg-amber-500/10 p-4 text-sm text-amber-100"
                >
                  <div className="flex items-start gap-3">
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
                    <div className="space-y-2.5">
                      <p>{status.message}</p>
                      {status.showMailtoFallback ? (
                        <a
                          href={buildMailtoHref()}
                          className="inline-flex items-center gap-2 rounded-lg border border-amber-400/40 bg-amber-500/20 px-3.5 py-2 text-xs font-semibold text-amber-100 transition-colors hover:bg-amber-500/30"
                        >
                          <Mail className="h-3.5 w-3.5" />
                          Open Pre-filled Email in Mail Client
                        </a>
                      ) : null}
                    </div>
                  </div>
                </div>
              ) : null}

              <div className="flex flex-col items-stretch justify-between gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                <button
                  type="submit"
                  disabled={status.type === "submitting"}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_26px_rgba(124,58,237,0.4)] transition-all hover:from-violet-500 hover:to-purple-500 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer sm:w-auto"
                >
                  {status.type === "submitting" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending Message...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Send Message
                    </>
                  )}
                </button>

                <p className="text-xs text-slate-400">
                  Direct inbox:{" "}
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="text-violet-300 hover:underline"
                  >
                    {PROFILE.email}
                  </a>
                </p>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
