/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React from "react";
import { PortableText } from "@portabletext/react";

export const PortableTextRenderer: React.FC<{ value: any }> = ({ value }) => {
  return (
    <PortableText
      value={value}
      components={{
        block: {
          h1: ({ children }) => (
            <h1 className="mt-12 font-display text-3xl font-bold text-white">{children}</h1>
          ),
          h2: ({ children }) => (
            <h2 className="mt-10 font-display text-2xl font-semibold text-white">{children}</h2>
          ),
          h3: ({ children }) => (
            <h3 className="mt-8 font-display text-xl font-semibold text-white">{children}</h3>
          ),
          h4: ({ children }) => (
            <h4 className="mt-8 font-display text-lg font-semibold text-white">{children}</h4>
          ),
          p: ({ children }) => (
            <p className="mt-5 leading-relaxed text-zinc-300">{children}</p>
          ),
          blockquote: ({ children }) => (
            <blockquote className="mt-6 border-l-2 border-blue-primary/60 pl-5 italic text-zinc-400">
              {children}
            </blockquote>
          ),
        },
        list: {
          bullet: ({ children }) => (
            <ul className="ml-5 mt-4 list-disc space-y-2 text-zinc-300 marker:text-blue-primary">
              {children}
            </ul>
          ),
          number: ({ children }) => (
            <ol className="ml-5 mt-4 list-decimal space-y-2 text-zinc-300 marker:text-blue-primary">
              {children}
            </ol>
          ),
        },
        marks: {
          link: ({ children, value }) => (
            <a
              href={value?.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-primary underline underline-offset-4 transition-colors hover:text-blue-light"
            >
              {children}
            </a>
          ),
          code: ({ children }) => (
            <code className="rounded-md border border-white/10 bg-white/[0.06] px-1.5 py-0.5 font-mono text-sm text-pink-light">
              {children}
            </code>
          ),
        },
        types: {
          code: ({ value }) => {
            // The 'code' type in your schema includes 'code', 'language', etc.
            // Default the language to 'javascript' if none is provided
            const { code, language = "javascript", filename } = value;

            return (
              <div className="my-8 overflow-hidden rounded-xl border border-white/10">
                <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.04] px-4 py-2">
                  <span className="font-mono text-xs text-zinc-400">
                    {filename || language}
                  </span>
                  <span className="flex gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                    <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                    <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                  </span>
                </div>
                <pre className="overflow-auto bg-ink-900 p-5 font-mono text-sm leading-relaxed text-zinc-200">
                  <code className={`language-${language}`}>{code}</code>
                </pre>
              </div>
            );
          },
        },
      }}
    />
  );
};
