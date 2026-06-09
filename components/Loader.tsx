'use client';

import React from "react";
import { motion } from 'framer-motion';

export default function Loading() {
  return (
    <section className="min-h-[40vh] flex flex-col items-center justify-center gap-5">
      <div className="relative h-14 w-14">
        {/* Spinning gradient ring */}
        <motion.div
          className="absolute inset-0 rounded-full"
          style={{
            background:
              "conic-gradient(from 0deg, transparent 10%, var(--color-blue-primary), var(--color-pink-primary))",
            WebkitMask:
              "radial-gradient(farthest-side, transparent calc(100% - 3px), black calc(100% - 3px))",
            mask: "radial-gradient(farthest-side, transparent calc(100% - 3px), black calc(100% - 3px))",
          }}
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        />
        {/* Center dot */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.span
            className="h-1.5 w-1.5 rounded-full bg-white"
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 1.2, repeat: Infinity }}
          />
        </div>
      </div>
      <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-zinc-600">
        Loading
      </span>
    </section>
  );
}
