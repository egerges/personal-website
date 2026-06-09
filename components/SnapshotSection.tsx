"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  BriefcaseIcon,
  AcademicCapIcon,
  TrophyIcon,
  StarIcon,
} from "@heroicons/react/24/solid";

import Button from "@components/Button";

const SnapshotSection: React.FC = () => {
  const milestones = [
    {
      year: "2025-Present",
      title: "Technology Consultant at XP3R",
      description: "Providing strategic technology consulting and digital transformation solutions to drive business growth.",
      type: "work",
      status: "active"
    },
    {
      year: "2023-2024",
      title: "Full-Stack Developer at Proof of ID",
      description: "Delivered enterprise SaaS solutions with a focus on efficiency and innovation.",
      type: "work",
      status: "completed"
    },
    {
      year: "2023",
      title: "Completed Postgraduate Certificate in Web Design and Development",
      description: "Humber College, Toronto",
      type: "education",
      status: "completed"
    },
    {
      year: "2022",
      title: "University Innovation Fellow at Stanford University",
      description: "Fostered innovation and entrepreneurship.",
      type: "achievement",
      status: "completed"
    },
    {
      year: "2021-2023",
      title: "Frontend Developer at BitsProof",
      description: "Enhanced user interface designs and optimized task completion speeds.",
      type: "work",
      status: "completed"
    },
    {
      year: "2021",
      title: "Graduated from Saint Joseph University",
      description: "Earned a BA in Computer Science with a Minor in Business.",
      type: "education",
      status: "completed"
    },
  ];

  const typeStyles: Record<
    string,
    { icon: React.ReactNode; accent: string; label: string }
  > = {
    work: {
      icon: <BriefcaseIcon className="w-3.5 h-3.5" />,
      accent: "text-blue-primary border-blue-primary/30 bg-blue-primary/10",
      label: "Work",
    },
    education: {
      icon: <AcademicCapIcon className="w-3.5 h-3.5" />,
      accent: "text-violet-300 border-violet-400/30 bg-violet-400/10",
      label: "Education",
    },
    achievement: {
      icon: <TrophyIcon className="w-3.5 h-3.5" />,
      accent: "text-amber-300 border-amber-400/30 bg-amber-400/10",
      label: "Achievement",
    },
    default: {
      icon: <StarIcon className="w-3.5 h-3.5" />,
      accent: "text-zinc-300 border-white/20 bg-white/5",
      label: "Milestone",
    },
  };

  return (
    <section className="relative w-full py-14 sm:py-16 lg:py-20">
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-10 sm:mb-14"
        >
          <p className="eyebrow mb-4">Career Timeline</p>
          <h2 className="section-title">Professional Journey</h2>
          <p className="section-subtitle mt-5">
            A timeline of growth, innovation, and professional excellence
          </p>
        </motion.div>

        {/* Timeline */}
        <ol className="relative border-l border-white/10 ml-3 sm:ml-6 space-y-6">
          {milestones.map((milestone, index) => {
            const style = typeStyles[milestone.type] || typeStyles.default;
            return (
              <motion.li
                key={index}
                className="relative pl-8 sm:pl-12"
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
              >
                {/* Node */}
                <span
                  className={`absolute -left-[15px] top-1 flex h-[30px] w-[30px] items-center justify-center rounded-full border bg-ink-950 ${style.accent}`}
                >
                  {style.icon}
                </span>

                <div className="surface-card surface-card-hover p-6 sm:p-7 group">
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <span className="font-mono text-xs text-zinc-500 tracking-wider">
                      {milestone.year}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${style.accent}`}
                    >
                      {style.label}
                    </span>
                    {milestone.status === "active" && (
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-emerald-400">
                        <span className="relative flex h-1.5 w-1.5">
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        </span>
                        Current
                      </span>
                    )}
                  </div>

                  <h3 className="font-display text-lg sm:text-xl font-semibold text-white leading-snug">
                    {milestone.title}
                  </h3>
                  <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
                    {milestone.description}
                  </p>
                </div>
              </motion.li>
            );
          })}
        </ol>

        {/* Call to Action */}
        <motion.div
          className="flex flex-col items-center gap-6 mt-12 sm:mt-14 text-center"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-base sm:text-lg text-zinc-400 leading-relaxed max-w-2xl">
            Ready to add the next chapter to this story?
            <br />
            Let&apos;s collaborate and create something exceptional.
          </p>

          <Button
            text="Start a Conversation"
            variant="secondary"
            link="/contact"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default SnapshotSection;
