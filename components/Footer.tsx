"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { EnvelopeIcon, MapPinIcon } from "@heroicons/react/24/outline";

import { openCookiePreferences } from "@components/CookieConsent";

const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
    <path d="M19 0h-14c-2.76 0-5 2.24-5 5v14c0 2.76 2.24 5 5 5h14c2.76 0 5-2.24 5-5v-14c0-2.76-2.24-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.27c-.97 0-1.75-.79-1.75-1.76s.78-1.76 1.75-1.76 1.75.79 1.75 1.76-.78 1.76-1.75 1.76zm13.5 12.27h-3v-5.6c0-3.37-4-3.11-4 0v5.6h-3v-11h3v1.77c1.4-2.59 7-2.78 7 2.48v6.75z" />
  </svg>
);

const GitHubIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
    <path d="M12 0c-6.63 0-12 5.37-12 12 0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58 0-.29-.01-1.04-.02-2.04-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.49 1 .11-.78.42-1.31.76-1.61-2.66-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23.96-.27 1.98-.4 3-.4s2.04.13 3 .4c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.49 5.92.43.37.81 1.1.81 2.22 0 1.61-.01 2.9-.01 3.29 0 .32.21.7.82.58 4.77-1.59 8.2-6.09 8.2-11.39 0-6.63-5.37-12-12-12z" />
  </svg>
);

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/blog", label: "Blog" },
    { href: "/contact", label: "Contact" },
  ];

  const socials = [
    {
      href: "https://www.linkedin.com/in/elio-gerges",
      label: "LinkedIn",
      icon: <LinkedInIcon />,
    },
    {
      href: "https://github.com/egerges",
      label: "GitHub",
      icon: <GitHubIcon />,
    },
  ];

  return (
    <footer
      className="relative border-t border-white/[0.08] bg-ink-900"
      aria-labelledby="footer-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16">
        {/* CTA band */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="surface-card relative overflow-hidden p-8 sm:p-12 mb-14 text-center"
        >
          <div
            className="absolute inset-0 bg-gradient-to-br from-blue-primary/[0.07] via-transparent to-pink-primary/[0.07] pointer-events-none"
            aria-hidden="true"
          />
          <p className="relative font-display text-2xl sm:text-3xl font-semibold text-white">
            Let’s create something{" "}
            <span className="text-gradient">amazing</span> together!
          </p>
          <div className="relative mt-7">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-7 py-3.5 font-semibold text-ink-950 transition-all duration-300 hover:bg-zinc-200 hover:shadow-glow-blue active:scale-[0.98]"
              aria-label="Contact Elio Gerges"
            >
              Contact Me
            </Link>
          </div>
        </motion.div>

        {/* Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 mb-14">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2.5" aria-label="Navigate to Home">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-primary to-pink-primary font-display text-sm font-bold text-ink-950">
                EG
              </span>
              <span className="font-display text-lg font-semibold text-white">
                Elio Gerges
              </span>
            </Link>
            <p className="mt-4 text-sm text-zinc-500 leading-relaxed">
              Technology consultant turning ideas into strategic solutions.
            </p>
            <div className="mt-5 flex gap-3">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-zinc-400 transition-all duration-300 hover:text-white hover:border-white/25 hover:bg-white/[0.07]"
                  aria-label={`Follow on ${social.label}`}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3
              id="footer-heading"
              className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500 mb-5"
            >
              Navigation
            </h3>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href + link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-zinc-400 transition-colors duration-300 hover:text-white"
                    aria-label={`Navigate to ${link.label} page`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500 mb-5">
              Contact
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="mailto:info@eliogerges.com"
                  className="inline-flex items-center gap-2.5 text-sm text-zinc-400 transition-colors duration-300 hover:text-white"
                  aria-label="Email Elio Gerges"
                >
                  <EnvelopeIcon className="h-4 w-4 text-blue-primary" />
                  info@eliogerges.com
                </a>
              </li>
              <li>
                <p
                  className="inline-flex items-center gap-2.5 text-sm text-zinc-400"
                  aria-label="Location information"
                >
                  <MapPinIcon className="h-4 w-4 text-pink-primary" />
                  Los Angeles, California, USA
                </p>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/[0.06] pt-8 text-xs text-zinc-500">
          <p>© {currentYear} Elio Gerges. All Rights Reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <Link
              href="/privacy"
              className="transition-colors duration-300 hover:text-white"
              aria-label="Navigate to Privacy Policy"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="transition-colors duration-300 hover:text-white"
              aria-label="Navigate to Terms of Service"
            >
              Terms &amp; Conditions
            </Link>
            <button
              onClick={openCookiePreferences}
              className="transition-colors duration-300 hover:text-white"
              aria-label="Manage cookie preferences"
            >
              Manage Cookies
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
