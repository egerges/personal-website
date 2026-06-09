"use client";

import { useEffect } from "react";
import { motion, stagger, useAnimate } from "framer-motion";

import { cn } from "@/lib/utils";

/**
 * Word-by-word reveal. Inherits font size, weight and color from its parent
 * heading so each section stays in control of its own typography.
 */
export const TextGeneratedEffect = ({
  words,
  className,
  filter = true,
  duration = 0.5,
}: {
  words: string;
  className?: string;
  filter?: boolean;
  duration?: number;
}) => {
  const [scope, animate] = useAnimate();
  const wordsArray = words.split(" ");
  useEffect(() => {
    animate(
      "span",
      {
        opacity: 1,
        filter: filter ? "blur(0px)" : "none",
      },
      {
        duration: duration ? duration : 1,
        delay: stagger(0.12),
      },
    );
  }, [animate, duration, filter]);

  return (
    <motion.span ref={scope} className={cn("inline", className)}>
      {wordsArray.map((word, idx) => {
        return word.includes("\\n") ? (
          <br key={`br-${word + idx}`} />
        ) : (
          <motion.span
            key={word + idx}
            className="opacity-0 inline-block"
            style={{
              filter: filter ? "blur(8px)" : "none",
            }}
          >
            {word}&nbsp;
          </motion.span>
        );
      })}
    </motion.span>
  );
};
