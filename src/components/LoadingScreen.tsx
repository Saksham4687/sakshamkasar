"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

export function LoadingScreen() {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const duration = prefersReducedMotion ? 150 : 750;
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, duration);
    return () => window.clearTimeout(timer);
  }, [prefersReducedMotion]);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          key="portfolio-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          aria-hidden="true"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#06060b] pointer-events-none"
        >
          <div className="relative flex flex-col items-center">
            <div className="relative flex h-20 w-20 items-center justify-center">
              <motion.span
                animate={prefersReducedMotion ? undefined : { rotate: 360 }}
                transition={{
                  repeat: Infinity,
                  duration: 1.6,
                  ease: "linear",
                }}
                className="absolute inset-0 rounded-2xl border border-violet-500/35 border-t-violet-400 shadow-[0_0_30px_rgba(139,92,246,0.3)]"
              />
              <span className="font-mono text-xl font-bold tracking-wider text-white">
                SK
              </span>
            </div>
            <div className="mt-5 h-1 w-36 overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{ duration: prefersReducedMotion ? 0.1 : 0.65, ease: "easeInOut" }}
                className="h-full w-full rounded-full bg-gradient-to-r from-violet-600 via-purple-400 to-fuchsia-500"
              />
            </div>
            <p className="mt-3 font-mono text-xs tracking-[0.22em] text-slate-400 uppercase">
              Saksham Kasar
            </p>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
