"use client";

import { motion } from "framer-motion";
import Link from "next/link";

import { cn } from "@lib/utils";

interface ButtonProps {
  text: string;
  link: string;
  variant?: "primary" | "secondary";
}

const MotionLink = motion.create(Link);

const Button: React.FC<ButtonProps> = ({ text, link, variant = "primary" }) => {
  const buttonStyles = cn(
    "inline-block px-6 py-3 rounded-xl font-medium text-lg shadow-xl hover:shadow-2xl transition-all duration-300 border border-white/20 backdrop-blur-sm relative overflow-hidden group focus:ring-2 focus:ring-offset-2 focus-visible:outline-none",
    variant === "primary"
      ? "bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white focus:ring-blue-400"
      : "bg-gradient-to-r from-[var(--color-blue-primary)] via-purple-500 to-[var(--color-pink-primary)] text-white hover:from-[var(--color-blue-light)] hover:via-purple-400 hover:to-[var(--color-pink-light)] focus:ring-[var(--color-blue-light)]"
  );

  return (
    <MotionLink
      href={link}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={buttonStyles}
    >
      {/* Glowing background effect */}
      <span className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-in-out"></span>
      <span className="relative z-10">{text}</span>
    </MotionLink>
  );
};

export default Button;
