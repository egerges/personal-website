"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import {
  ArrowTopRightOnSquareIcon,
  CodeBracketIcon,
  EyeIcon,
  ChevronDownIcon,
} from "@heroicons/react/24/outline";

interface ExpandableCardProps {
  title: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  technologies: string[];
  category: string;
  year: string;
  status: "completed" | "in-progress" | "concept";
  links?: {
    demo?: string;
    github?: string;
    details?: string;
  };
}

const VISIBLE_TECH_COUNT = 4;

export const ExpandableCard: React.FC<ExpandableCardProps> = ({
  title,
  shortDescription,
  fullDescription,
  image,
  technologies,
  category,
  year,
  status,
  links
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const statusStyles = {
    completed: "text-emerald-300 border-emerald-400/30 bg-emerald-400/10",
    "in-progress": "text-blue-primary border-blue-primary/30 bg-blue-primary/10",
    concept: "text-pink-light border-pink-primary/30 bg-pink-primary/10",
  };

  const statusLabels = {
    completed: "Shipped",
    "in-progress": "In progress",
    concept: "Concept",
  };

  const visibleTech = isExpanded
    ? technologies
    : technologies.slice(0, VISIBLE_TECH_COUNT);
  const hiddenTechCount = technologies.length - VISIBLE_TECH_COUNT;

  return (
    <motion.article
      className="group relative flex h-full flex-col surface-card surface-card-hover overflow-hidden"
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      {/* Image */}
      <div className="relative h-44 md:h-48 overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/30 to-transparent" />

        {/* Status badge */}
        <span
          className={`absolute top-4 right-4 rounded-full border px-3 py-1 text-[11px] font-medium ${statusStyles[status]}`}
        >
          {statusLabels[status]}
        </span>

        {/* Category & year */}
        <div className="absolute bottom-4 left-4 flex items-center gap-2 font-mono text-xs text-zinc-300">
          <span className="rounded-md bg-black/50 border border-white/10 px-2.5 py-1 backdrop-blur-sm">
            {category}
          </span>
          <span className="rounded-md bg-black/50 border border-white/10 px-2.5 py-1 backdrop-blur-sm">
            {year}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col gap-4 p-6">
        <h3 className="font-display text-lg sm:text-xl font-semibold text-white leading-snug">
          {title}
        </h3>

        <p className="text-sm text-zinc-400 leading-relaxed">
          {shortDescription}
        </p>

        {/* Tech stack — always visible so visitors can scan it at a glance */}
        <div className="flex flex-wrap gap-2">
          {visibleTech.map((tech, index) => (
            <span
              key={index}
              className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-zinc-300 transition-colors hover:border-blue-primary/40 hover:text-white"
            >
              {tech}
            </span>
          ))}
          {!isExpanded && hiddenTechCount > 0 && (
            <button
              onClick={() => setIsExpanded(true)}
              className="rounded-full border border-dashed border-white/15 px-3 py-1 text-xs text-zinc-500 transition-colors hover:border-blue-primary/40 hover:text-white"
              aria-label={`Show ${hiddenTechCount} more technologies`}
            >
              +{hiddenTechCount} more
            </button>
          )}
        </div>

        {/* Expandable long description */}
        <AnimatePresence initial={false}>
          {isExpanded && (
            <motion.p
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="overflow-hidden text-sm text-zinc-300 leading-relaxed"
            >
              {fullDescription}
            </motion.p>
          )}
        </AnimatePresence>

        {/* Actions — always visible */}
        <div className="mt-auto flex flex-wrap items-center gap-3 border-t border-white/[0.06] pt-4">
          {links?.demo && (
            <a
              href={links.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-xs font-semibold text-ink-950 transition-colors hover:bg-zinc-200"
            >
              <EyeIcon className="w-3.5 h-3.5" />
              Demo
            </a>
          )}
          {links?.github && (
            <a
              href={links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-zinc-200 transition-colors hover:bg-white/[0.08]"
            >
              <CodeBracketIcon className="w-3.5 h-3.5" />
              Code
            </a>
          )}
          {links?.details && (
            <a
              href={links.details}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-zinc-200 transition-colors hover:bg-white/[0.08]"
            >
              <ArrowTopRightOnSquareIcon className="w-3.5 h-3.5" />
              Details
            </a>
          )}

          <button
            onClick={() => setIsExpanded(!isExpanded)}
            aria-expanded={isExpanded}
            aria-label={isExpanded ? `Show less about ${title}` : `Read more about ${title}`}
            className="ml-auto inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500 transition-colors hover:text-white"
          >
            {isExpanded ? "Show less" : "Read more"}
            <motion.span
              animate={{ rotate: isExpanded ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <ChevronDownIcon className="w-3.5 h-3.5" />
            </motion.span>
          </button>
        </div>
      </div>
    </motion.article>
  );
};
