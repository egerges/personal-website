"use client";

import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useScroll,
  useReducedMotion,
} from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon, CheckIcon, MapPinIcon } from "@heroicons/react/24/outline";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
};

const Hero: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  /* Mouse parallax — transform-only, spring-damped, skipped for
     reduced-motion users and coarse pointers (the handler never fires
     on touch since there is no mousemove). */
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 20 });

  const chipFarX = useTransform(springX, (v) => v * 24);
  const chipFarY = useTransform(springY, (v) => v * 18);
  const chipNearX = useTransform(springX, (v) => v * -16);
  const chipNearY = useTransform(springY, (v) => v * -12);
  const portraitX = useTransform(springX, (v) => v * 8);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  /* Scroll parallax — the giant type drifts slower than the portrait,
     giving depth as you scroll away from the hero. */
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const typeY = useTransform(scrollYProgress, [0, 1], [0, prefersReducedMotion ? 0 : 120]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, prefersReducedMotion ? 0 : 48]);
  const chipsY = useTransform(scrollYProgress, [0, 1], [0, prefersReducedMotion ? 0 : -60]);

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative flex min-h-screen flex-col overflow-hidden bg-aurora px-4 sm:px-6 lg:px-8"
      aria-label="Hero Section"
    >
      {/* Fine grid that fades toward the content */}
      <div
        className="absolute inset-0 bg-grid-white/[0.025] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)] pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col pt-28 lg:pt-32">
        {/* Giant display name — sits behind the portrait */}
        <motion.h1
          style={{ y: typeY }}
          className="relative z-0 select-none text-center font-display font-bold uppercase leading-[0.82] tracking-tight"
        >
          <motion.span
            {...fadeUp}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="block text-[clamp(4rem,16vw,11rem)] text-white"
          >
            Elio
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="text-gradient block text-[clamp(4rem,16vw,11rem)]"
          >
            Gerges
          </motion.span>
        </motion.h1>

        {/* Portrait — overlaps the type like a cutout */}
        <motion.div
          style={{ y: portraitY, x: portraitX }}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 mx-auto -mt-[clamp(3.5rem,13vw,9rem)] w-[min(78vw,420px)]"
        >
          <div className="relative aspect-[1181/1412]">
            <Image
              src={"/hero.png"}
              alt={"Elio Pic"}
              fill
              sizes="(max-width: 640px) 78vw, 420px"
              className="object-contain drop-shadow-[0_24px_48px_rgba(0,0,0,0.6)]"
              priority
            />
          </div>
          {/* Fade the cutout into the canvas */}
          <div
            className="pointer-events-none absolute inset-x-0 -bottom-1 h-28 bg-gradient-to-t from-ink-950 via-ink-950/70 to-transparent"
            aria-hidden="true"
          />
        </motion.div>

        {/* Floating chips — desktop only, parallax layers (real facts only) */}
        <motion.div
          style={{ y: chipsY }}
          className="pointer-events-none absolute inset-0 z-20 hidden lg:block"
          aria-hidden="true"
        >
          {/* Availability card — near layer */}
          <motion.div
            style={{ x: chipNearX, y: chipNearY }}
            className="absolute right-[8%] top-[34%]"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.9 }}
          >
            <div className="surface-card flex items-center gap-3 px-4 py-3">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <div>
                <p className="text-xs font-semibold text-white">Open to new projects</p>
                <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                  Est. 2021
                </p>
              </div>
            </div>
          </motion.div>

          {/* Role chip — far layer */}
          <motion.div
            style={{ x: chipFarX, y: chipFarY }}
            className="absolute left-[7%] top-[30%]"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.05 }}
          >
            <div className="surface-card flex items-center gap-3 px-4 py-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-primary to-pink-primary font-display text-xs font-bold text-ink-950">
                EG
              </span>
              <div>
                <p className="text-xs font-semibold text-white">Technology Consultant</p>
                <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                  @ XP3R
                </p>
              </div>
            </div>
          </motion.div>

          {/* Location chip — far layer */}
          <motion.div
            style={{ x: chipFarX, y: chipFarY }}
            className="absolute bottom-[30%] right-[14%]"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.2 }}
          >
            <div className="surface-card flex items-center gap-2 px-4 py-2.5">
              <MapPinIcon className="h-4 w-4 text-pink-primary" />
              <p className="text-xs font-medium text-zinc-300">Los Angeles, CA</p>
            </div>
          </motion.div>
        </motion.div>

        {/* Info block — bottom-left on desktop, stacked below on mobile */}
        <motion.div
          {...fadeUp}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="relative z-20 mx-auto -mt-6 max-w-md pb-16 text-center lg:absolute lg:bottom-16 lg:left-0 lg:mx-0 lg:mt-0 lg:max-w-sm lg:pb-0 lg:text-left"
        >
          <p className="mb-3 inline-flex items-center gap-2.5">
            <span className="flex h-5 w-5 items-center justify-center rounded-md border border-blue-primary/40 bg-blue-primary/15">
              <CheckIcon className="h-3 w-3 text-blue-primary" />
            </span>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-300">
              Expert Technology Consultant
            </span>
          </p>

          <p className="text-sm leading-relaxed text-zinc-400">
            A Technology Consultant at XP3R, bridging the gap between complex
            technical challenges and strategic business solutions with
            innovative thinking and proven expertise.
          </p>

          <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row lg:items-start">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-ink-950 transition-all duration-300 hover:bg-zinc-200 hover:shadow-glow-blue active:scale-[0.98]"
            >
              Work with me!
              <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.03] px-6 py-3 text-sm font-semibold text-zinc-200 transition-colors duration-300 hover:bg-white/[0.07] hover:border-white/25"
            >
              Read the blog
            </Link>
          </div>
        </motion.div>

        {/* Secondary line — kept from the original copy, anchored bottom-right on desktop */}
        <motion.p
          {...fadeUp}
          transition={{ duration: 0.8, delay: 0.75 }}
          className="relative z-20 mx-auto hidden max-w-xs pb-16 text-right text-xs leading-relaxed text-zinc-500 lg:absolute lg:bottom-16 lg:right-0 lg:block lg:pb-0"
        >
          Empowering organizations to leverage technology strategically,
          optimize processes, and drive digital transformation with tailored
          consulting solutions.
        </motion.p>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-zinc-600 lg:flex"
        aria-hidden="true"
      >
        <motion.span
          animate={prefersReducedMotion ? undefined : { y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="h-8 w-px bg-gradient-to-b from-zinc-500 to-transparent"
        />
      </motion.div>
    </section>
  );
};

export default Hero;
