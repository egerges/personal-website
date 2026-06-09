/* eslint-disable @typescript-eslint/no-explicit-any */

"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from 'next/link';

import { client } from "@/sanity/lib/client";
import { BlogCard } from "@components/blog/BlogCard";
import { FeaturedPost } from "@components/blog/FeaturedPost";
import { BlogSearchBar } from "@components/blog/BlogSearchBar";
import { GoogleAd } from "@components/blog/GoogleAd";
import Loader from "@/components/Loader";

export default function BlogPage() {
  const [posts, setPosts] = useState<any[]>([]);
  const [featuredPosts, setFeaturedPosts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  // Get unique titles and categories for suggestions
  const suggestions = Array.from(new Set([
    ...posts.map(post => post.title),
    ...posts.flatMap(post => post.categories?.map((cat: any) => cat.title) || [])
  ]));

  useEffect(() => {
    async function fetchPosts() {
      try {
        const postsQuery = `*[_type == "post"] | order(publishedAt desc) {
            _id,
            title,
            slug,
            mainImage,
            body,
            categories[]->{title},
            publishedAt,
            author->{name, image}
        }`;

        const featuredQuery = `*[_type == "post" && featured == true][0...2] {
            _id,
            title,
            slug,
            mainImage,
            body
        }`;

        const [allPosts, featured] = await Promise.all([
          client.fetch(postsQuery),
          client.fetch(featuredQuery),
        ]);

        setPosts(allPosts);
        setFeaturedPosts(featured);
      } catch (error) {
        console.error("Failed to fetch posts:", error);
      } finally {
        setIsLoading(false);
      }
    }

    fetchPosts();
  }, []);

  const filteredPosts = posts.filter(post =>
    post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    post.categories?.some((cat: any) => cat.title.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  if (isLoading) {
    return (
      <section className="flex min-h-screen items-center justify-center">
        <Loader />
      </section>
    );
  }

  if (!posts.length) {
    return (
      <section className="relative min-h-screen px-4 pt-36 pb-20 text-center bg-aurora">
        <div className="mx-auto max-w-3xl">
          <p className="eyebrow mb-4">The Blog</p>
          <h1 className="section-title">
            Insights and <span className="text-gradient">Stories</span>
          </h1>
          <p className="section-subtitle mt-5">
            Exploring technology, design, and innovation one post at a time.
          </p>
          <BlogSearchBar searchQuery={searchQuery} onSearchChange={setSearchQuery} suggestions={suggestions} />
          <p className="mt-10 text-zinc-500">No blog posts available yet. Check back soon!</p>
        </div>
      </section>
    );
  }

  const NoResultsMessage = () => (
    <div className="py-14 text-center">
      <p className="mb-6 text-zinc-400">
        No posts found matching &quot;{searchQuery}&quot;. Would you like to write about this topic?
      </p>
      <Link
        href="/contact"
        className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-ink-950 transition-colors hover:bg-zinc-200"
        aria-label="Contact Me to Contribute"
      >
        Contact Me to Contribute
      </Link>
      <p className="mt-4 text-sm text-zinc-600">
        Share your knowledge and expertise with our community!
      </p>
    </div>
  );

  return (
    <section className="min-h-screen px-4 sm:px-6 lg:px-8 pb-20">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="relative pt-36 pb-10 text-center bg-aurora"
      >
        <div className="mx-auto max-w-3xl">
          <p className="eyebrow mb-4">The Blog</p>
          <h1 className="section-title">
            Insights and <span className="text-gradient">Stories</span>
          </h1>
          <p className="section-subtitle mt-5">
            Exploring technology, design, and innovation one post at a time.
          </p>
          <BlogSearchBar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            suggestions={suggestions}
          />
        </div>
      </motion.div>

      {/* Featured Posts */}
      {featuredPosts.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mx-auto mb-16 max-w-6xl"
        >
          <div className="mb-6 flex items-center gap-4">
            <h2 className="font-display text-xl sm:text-2xl font-semibold text-white">
              Featured
            </h2>
            <div className="h-px flex-1 bg-gradient-to-r from-white/15 to-transparent" />
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {featuredPosts.map((post) => (
              <FeaturedPost key={post._id} post={post} />
            ))}
          </div>
        </motion.div>
      )}

      {/* Google Ad */}
      <GoogleAd adSlot="header-ad-slot" />

      {/* All Posts */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.25 }}
        className="mx-auto max-w-6xl"
      >
        <div className="mb-6 flex items-center gap-4">
          <h2 className="font-display text-xl sm:text-2xl font-semibold text-white">
            All Posts
          </h2>
          <span className="font-mono text-xs text-zinc-600">
            {filteredPosts.length}
          </span>
          <div className="h-px flex-1 bg-gradient-to-r from-white/15 to-transparent" />
        </div>

        {filteredPosts.length === 0 ? (
          <NoResultsMessage />
        ) : (
          <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {filteredPosts.map((post) => (
              <BlogCard key={post._id} post={post} />
            ))}
          </div>
        )}
      </motion.div>

      {/* Google Ad */}
      <GoogleAd adSlot="footer-ad-slot" />
    </section>
  );
}
