"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { urlFor } from "@/sanity/lib/image";
import Post from "@/types/Post";

export const BlogCard: React.FC<{ post: Post }> = ({ post }) => {
  const bodyText = post.body?.[0]?.children?.[0]?.text || "No content available.";
  const authorName = post.author?.name || "Unknown Author";

  return (
    <Link
      href={`/blog/${post.slug.current}`}
      aria-label={`Read more about ${post.title}`}
      className="group block h-full"
    >
      <article className="surface-card surface-card-hover flex h-full flex-col overflow-hidden transition-transform duration-300 group-hover:-translate-y-1">
        {/* Cover image */}
        <div className="relative h-44 overflow-hidden">
          <Image
            src={urlFor(post.mainImage).width(600).height(340).url()}
            alt={post.mainImage.alt || post.title}
            width={600}
            height={340}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-950/70 via-transparent to-transparent" />

          {/* Categories */}
          {post.categories && post.categories.length > 0 && (
            <div className="absolute bottom-3 left-3 flex flex-wrap gap-1.5">
              {post.categories.slice(0, 2).map((cat, idx) => (
                <span
                  key={idx}
                  className="rounded-full border border-white/15 bg-black/50 px-2.5 py-0.5 text-[11px] font-medium text-zinc-200 backdrop-blur-sm"
                >
                  {cat.title}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col p-5">
          <h3 className="font-display text-base sm:text-lg font-semibold leading-snug text-white transition-colors duration-300 group-hover:text-blue-primary line-clamp-2">
            {post.title}
          </h3>

          <p className="mt-2.5 text-sm leading-relaxed text-zinc-400 line-clamp-2">
            {bodyText}
          </p>

          {/* Author + date */}
          <div className="mt-auto flex items-center gap-2.5 pt-5">
            <div className="h-8 w-8 overflow-hidden rounded-full border border-white/15">
              {post.author?.image ? (
                <Image
                  src={urlFor(post.author.image).width(32).height(32).url()}
                  alt={authorName}
                  width={32}
                  height={32}
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-blue-primary to-pink-primary text-xs font-bold text-ink-950">
                  {authorName.charAt(0)}
                </div>
              )}
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-medium text-zinc-300">
                {authorName}
              </span>
              <span className="text-[11px] text-zinc-500">
                {new Date(post.publishedAt).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })}
              </span>
            </div>
            <span className="ml-auto text-xs font-medium text-blue-primary opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              Read →
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
};
