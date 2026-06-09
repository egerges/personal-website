"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowTopRightOnSquareIcon,
  EnvelopeIcon,
  MapPinIcon,
  CalendarDaysIcon,
} from "@heroicons/react/24/outline";

// import { ContactForm } from "@components/ContactForm";
import Link from "next/link";
import Loader from "@/components/Loader";

export default function ContactPage() {
  const calendlyRef = useRef<HTMLDivElement>(null);
  const [isCalendlyLoaded, setIsCalendlyLoaded] = useState(false);

  useEffect(() => {
    if (!calendlyRef.current) return;
    const observer = new MutationObserver(() => {
      if (calendlyRef.current && calendlyRef.current.innerHTML.trim() !== "") {
        setIsCalendlyLoaded(true);
        observer.disconnect();
      }
    });
    observer.observe(calendlyRef.current, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, []);

  const contactCards = [
    {
      icon: EnvelopeIcon,
      label: "Email",
      value: "info@eliogerges.com",
      href: "mailto:info@eliogerges.com",
    },
    {
      icon: MapPinIcon,
      label: "Based in",
      value: "Los Angeles, California, USA",
    },
    {
      icon: CalendarDaysIcon,
      label: "Availability",
      value: "Open to new projects",
    },
  ];

  return (
    <main className="min-h-screen px-4 sm:px-6 lg:px-8 pb-20">
      {/* Header */}
      <motion.section
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="relative pt-36 pb-12 text-center bg-aurora"
      >
        <p className="eyebrow mb-4">Get in Touch</p>
        <h1 className="section-title">
          Contact <span className="text-gradient">Me!</span>
        </h1>
        <p className="section-subtitle mt-5">
          Have a question or want to work together? Book a coffee chat and
          let&apos;s discuss.
        </p>
      </motion.section>

      {/* Contact info cards */}
      <motion.section
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.15 }}
        className="mx-auto mb-12 grid max-w-4xl gap-4 sm:grid-cols-3"
      >
        {contactCards.map((card) => {
          const Icon = card.icon;
          const content = (
            <div className="surface-card surface-card-hover flex h-full flex-col items-center gap-3 p-6 text-center">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-primary/20 bg-blue-primary/10">
                <Icon className="h-5 w-5 text-blue-primary" />
              </span>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-widest text-zinc-500">
                  {card.label}
                </p>
                <p className="mt-1 text-sm font-medium text-zinc-200">
                  {card.value}
                </p>
              </div>
            </div>
          );
          return card.href ? (
            <a key={card.label} href={card.href} className="block h-full">
              {content}
            </a>
          ) : (
            <div key={card.label} className="h-full">
              {content}
            </div>
          );
        })}
      </motion.section>

      {/* Calendly */}
      <motion.section
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.25 }}
        className="mx-auto max-w-3xl"
      >
        <div className="surface-card overflow-hidden">
          <div className="flex flex-col items-center gap-2 border-b border-white/[0.06] px-6 py-5 sm:flex-row sm:justify-between">
            <h2 className="font-display text-lg font-semibold text-white">
              Book a 30-minute chat
            </h2>
            <Link
              href="https://calendly.com/elio-gerges2000/30min"
              target="_blank"
              className="inline-flex items-center gap-2 text-sm font-medium text-blue-primary transition-colors hover:text-blue-light"
            >
              Open in Calendly
              <ArrowTopRightOnSquareIcon className="h-4 w-4" />
            </Link>
          </div>

          {!isCalendlyLoaded && (
            <div className="px-6 pt-8 text-center text-sm text-zinc-500">
              <Loader />
              Loading Calendly... (Use the link above if the calendar does not
              appear!)
            </div>
          )}

          {/* Calendly inline widget */}
          <div
            className="calendly-inline-widget"
            data-url="https://calendly.com/elio-gerges2000/30min?hide_gdpr_banner=1&background_color=0b0b12&text_color=d4d4d8&primary_color=6aa5ff"
            style={{ minWidth: "320px", height: "700px" }}
            ref={calendlyRef}
          />
          <script
            type="text/javascript"
            src="https://assets.calendly.com/assets/external/widget.js"
            async
          />
        </div>

        {/* <div className="text-center text-gray-500 text-sm m-6">
          OR
        </div>
        <ContactForm /> */}
      </motion.section>
    </main>
  );
}
