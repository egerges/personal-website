"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { href: "/", label: "Home" },
    { href: "/blog", label: "Blog" },
  ];

  return (
    <>
      <motion.nav
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="fixed top-0 left-0 w-full z-50"
        aria-label="Main Navigation"
      >
        <div className="px-4 pt-4 sm:px-6">
          {/* Floating pill bar */}
          <div
            className={`mx-auto flex h-14 max-w-3xl items-center justify-between rounded-full border pl-2 pr-2 transition-colors duration-500 ${
              isScrolled
                ? "border-white/[0.12] bg-ink-900/90 backdrop-blur-xl shadow-[0_8px_32px_-12px_rgba(0,0,0,0.8)]"
                : "border-white/[0.08] bg-ink-900/60 backdrop-blur-md"
            }`}
          >
            {/* Logo */}
            <Link
              href="/"
              className="group flex items-center gap-2.5 rounded-full py-1.5 pl-1.5 pr-3"
              aria-label="Navigate to Home"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-blue-primary to-pink-primary font-display text-sm font-bold text-ink-950">
                EG
              </span>
              <span className="font-display text-base font-semibold tracking-tight text-white group-hover:text-zinc-300 transition-colors">
                Elio Gerges
              </span>
            </Link>

            {/* Desktop Navigation — centered links */}
            <div className="hidden md:flex items-center gap-1">
              {links.map((link) => {
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300 ${
                      isActive
                        ? "text-white"
                        : "text-zinc-400 hover:text-white hover:bg-white/[0.05]"
                    }`}
                    aria-label={`Navigate to ${link.label}`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-0 rounded-full border border-white/10 bg-white/[0.06]"
                      />
                    )}
                    <span className="relative">{link.label}</span>
                  </Link>
                );
              })}
            </div>

            <div className="flex items-center gap-1">
              {/* CTA */}
              <Link
                href="/contact"
                className="hidden md:inline-flex rounded-full bg-white px-5 py-2 text-sm font-semibold text-ink-950 transition-all duration-300 hover:bg-zinc-200 hover:shadow-glow-blue"
                aria-label="Navigate to Contact Page"
              >
                Contact Me
              </Link>

              {/* Mobile Hamburger Menu */}
              <button
                className="md:hidden rounded-full p-2.5 text-zinc-300 hover:text-white hover:bg-white/[0.06] transition-colors"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-label={isMenuOpen ? "Close Menu" : "Open Menu"}
              >
                {isMenuOpen ? (
                  <XMarkIcon className="w-6 h-6" />
                ) : (
                  <Bars3Icon className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden"
              onClick={() => setIsMenuOpen(false)}
            />

            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="fixed top-0 right-0 h-full w-72 max-w-[85vw] bg-ink-900 border-l border-white/10 z-50 md:hidden"
            >
              <div className="flex flex-col h-full pt-24 px-6">
                <nav className="flex flex-col gap-1">
                  {links.map((link, index) => (
                    <motion.div
                      key={link.label}
                      initial={{ x: 24, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: index * 0.06 + 0.15 }}
                    >
                      <Link
                        href={link.href}
                        className="block rounded-xl px-4 py-3 text-lg font-medium text-zinc-300 hover:text-white hover:bg-white/[0.05] transition-colors"
                        onClick={() => setIsMenuOpen(false)}
                        aria-label={`Navigate to ${link.label}`}
                      >
                        {link.label}
                      </Link>
                    </motion.div>
                  ))}
                </nav>

                <motion.div
                  initial={{ y: 24, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="mt-6"
                >
                  <Link
                    href="/contact"
                    className="block w-full rounded-xl bg-white px-5 py-3.5 text-center font-semibold text-ink-950 transition-colors hover:bg-zinc-200"
                    onClick={() => setIsMenuOpen(false)}
                    aria-label="Navigate to Contact Page"
                  >
                    Contact Me
                  </Link>
                </motion.div>

                <div className="flex-1 flex items-end justify-center pb-10">
                  <div className="h-px w-16 bg-gradient-to-r from-blue-primary/50 to-pink-primary/50" />
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
