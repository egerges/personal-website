"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function NotFoundPage() {
  return (
    <section
      className="flex flex-col items-center justify-center min-h-screen bg-aurora px-4"
      aria-labelledby="error-heading"
    >
      <motion.h1
        id="error-heading"
        className="font-display text-8xl sm:text-9xl font-bold text-gradient"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        404
      </motion.h1>
      <motion.p
        className="mt-4 text-lg text-zinc-400 text-center"
        initial={{ y: 16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        Oops! The page you’re looking for doesn’t exist.
      </motion.p>
      <motion.div
        className="mt-8"
        initial={{ y: 16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-ink-950 transition-colors hover:bg-zinc-200"
          aria-label="Return to homepage"
        >
          Go Back Home
        </Link>
      </motion.div>
    </section>
  );
}
