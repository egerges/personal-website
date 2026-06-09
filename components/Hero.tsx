"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@heroicons/react/24/outline";

import { TextGeneratedEffect } from "@components/TextGeneratedEffect";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
};

const Hero: React.FC = () => {
  return (
    <section
      className="relative flex items-center min-h-screen px-4 sm:px-6 lg:px-8 overflow-hidden bg-aurora"
      aria-label="Hero Section"
    >
      {/* Fine grid that fades toward the content */}
      <div
        className="absolute inset-0 bg-grid-white/[0.025] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)] pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1.2fr_0.8fr] pt-28 pb-16 lg:py-0">
        {/* Content */}
        <div className="text-center lg:text-left">
          <motion.p
            {...fadeUp}
            transition={{ duration: 0.6 }}
            className="eyebrow mb-6"
          >
            Technology Consultant · XP3R
          </motion.p>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.1]">
            <TextGeneratedEffect words="Hey, I'm Elio! \n I turn" />
            {/* Animated as one node: per-word filters break background-clip gradients */}
            <motion.span
              className="text-gradient"
              initial={{ opacity: 0, filter: "blur(8px)" }}
              animate={{ opacity: 1, filter: "blur(0px)" }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              Ideas into Strategic Solutions.
            </motion.span>
          </h1>

          <motion.p
            {...fadeUp}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-6 text-base sm:text-lg text-zinc-400 leading-relaxed max-w-xl mx-auto lg:mx-0"
          >
            A Technology Consultant at XP3R, bridging the gap between complex
            technical challenges and strategic business solutions with
            innovative thinking and proven expertise.
          </motion.p>

          <motion.p
            {...fadeUp}
            transition={{ duration: 0.7, delay: 0.7 }}
            className="mt-3 text-sm text-zinc-500 leading-relaxed max-w-xl mx-auto lg:mx-0"
          >
            Empowering organizations to leverage technology strategically,
            optimize processes, and drive digital transformation with tailored
            consulting solutions.
          </motion.p>

          <motion.div
            {...fadeUp}
            transition={{ duration: 0.7, delay: 0.9 }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
          >
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-xl bg-white px-7 py-3.5 font-semibold text-ink-950 transition-all duration-300 hover:bg-zinc-200 hover:shadow-glow-blue active:scale-[0.98]"
            >
              Work with me!
              <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.03] px-7 py-3.5 font-semibold text-zinc-200 transition-colors duration-300 hover:bg-white/[0.07] hover:border-white/25"
            >
              Read the blog
            </Link>
          </motion.div>
        </div>

        {/* Portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-64 sm:w-72 lg:w-full max-w-sm"
        >
          {/* Soft brand glow behind the portrait */}
          <div
            className="absolute -inset-8 rounded-[2.5rem] bg-gradient-to-br from-blue-primary/25 via-transparent to-pink-primary/20 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative surface-card overflow-hidden rounded-3xl p-3">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-ink-800">
              <Image
                src={"/hero.png"}
                alt={"Elio Pic"}
                fill
                sizes="(max-width: 640px) 256px, (max-width: 1024px) 288px, 384px"
                className="object-cover object-top"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950/60 via-transparent to-transparent" />
            </div>

            {/* Availability badge */}
            <div className="flex items-center justify-between px-3 py-3">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                <span className="text-xs font-medium text-zinc-400">
                  Open to new projects
                </span>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-600">
                Est. 2021
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-2 text-zinc-600"
        aria-hidden="true"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.3em]">
          Scroll
        </span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="h-8 w-px bg-gradient-to-b from-zinc-500 to-transparent"
        />
      </motion.div>
    </section>
  );
};

export default Hero;
