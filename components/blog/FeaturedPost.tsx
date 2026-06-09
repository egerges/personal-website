/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { SparklesIcon } from "@heroicons/react/24/solid";
import { urlFor } from "@/sanity/lib/image";

export const FeaturedPost: React.FC<{ post: any }> = ({ post }) => {
  const previewText =
    post.body?.find((block: any) => block._type === "block")?.children?.[0]?.text ||
    "Click to read more.";

  return (
    <Link
      href={`/blog/${post.slug.current}`}
      aria-label={`Read featured post: ${post.title}`}
      className="group block h-full"
    >
      <article className="relative h-72 sm:h-80 overflow-hidden rounded-2xl border border-white/10 transition-all duration-300 hover:border-white/25">
        <Image
          src={urlFor(post.mainImage).width(800).height(450).url()}
          alt={post.mainImage.alt || "Featured post image"}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />

        {/* Readability gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/40 to-transparent" />

        {/* Featured badge */}
        <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full border border-pink-primary/30 bg-pink-primary/15 px-3 py-1 text-[11px] font-semibold text-pink-light backdrop-blur-sm">
          <SparklesIcon className="h-3 w-3" />
          Featured
        </span>

        {/* Content */}
        <div className="absolute inset-x-0 bottom-0 p-6">
          <h2 className="font-display text-xl sm:text-2xl font-semibold leading-snug text-white transition-colors duration-300 group-hover:text-blue-primary">
            {post.title}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-zinc-400 line-clamp-2">
            {previewText}
          </p>
          <span className="mt-4 inline-block text-sm font-medium text-blue-primary opacity-0 translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
            Read the story →
          </span>
        </div>
      </article>
    </Link>
  );
};
