"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Tooltip from "./Tooltip";

export const SkillsCard: React.FC<{
  title: string;
  images: { src: string; alt: string }[];
}> = ({ title, images }) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <motion.div
      className="group h-full"
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      aria-labelledby={`skills-card-${title}`}
    >
      <div className="surface-card surface-card-hover relative flex h-full flex-col gap-5 p-6 sm:p-7">
        {/* Title */}
        <div className="flex items-center justify-between">
          <h3
            id={`skills-card-${title}`}
            className="font-display text-base sm:text-lg font-semibold text-white"
          >
            {title}
          </h3>
          <span className="font-mono text-[11px] text-zinc-600">
            {images.length}
          </span>
        </div>

        <div className="h-px w-full bg-gradient-to-r from-white/10 to-transparent" />

        {/* Tech Icons */}
        <div className="flex flex-wrap gap-3">
          {images.map((image, index) => (
            <div
              key={index}
              className="relative flex h-12 w-12 items-center justify-center rounded-xl border border-white/[0.07] bg-white/[0.04] transition-all duration-300 hover:border-blue-primary/40 hover:bg-white/[0.08]"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              role="img"
              aria-label={image.alt}
            >
              <Image
                src={image.src}
                alt={image.alt}
                width={28}
                height={28}
                className="object-contain"
                style={{ backgroundColor: "transparent" }}
              />

              <Tooltip
                content={image.alt}
                isVisible={hoveredIndex === index}
                position="top"
                className="z-50"
              />
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};
