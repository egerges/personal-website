/* eslint-disable @typescript-eslint/no-explicit-any */

import { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { client } from "@/sanity/lib/client";
import { PortableTextRenderer } from "@components/blog/PortableTextRenderer"; // Client component
import { RelatedPosts } from "@components/blog/RelatedPosts"; // Client component
import { GoogleAd } from "@components/blog/GoogleAd"; // Client component
import { urlFor } from "@/sanity/lib/image";

/**
 * 1) Indicate that this route is dynamic so Next.js won't attempt static generation.
 *    This is often necessary when dealing with dynamic or async route data.
 */
export const dynamic = 'force-dynamic';

// Define the shape of your post data
interface Post {
  _id: string;
  title: string;
  body: any;
  mainImage?: any;
  publishedAt: string;
  author?: {
    name?: string;
    image?: any;
  };
  categories?: { title: string }[];
}

/**
 * Fetch a single post by slug from Sanity (server-side).
 */
async function fetchPost(slug: string): Promise<Post | null> {
  try {
    const query = `*[_type == "post" && slug.current == $slug][0]{
      _id,
      title,
      body,
      mainImage,
      publishedAt,
      author->{ name, image },
      categories[]->{ title }
    }`;
    const data = await client.fetch(query, { slug });
    return data || null;
  } catch (error) {
    console.error("Failed to fetch post:", error);
    return null;
  }
}

type BlogPageProps = {
  slug: string;
};

type AsyncBlogPageProps = Promise<BlogPageProps>;;

/**
 * (Optional) generateMetadata for dynamic head tags
 * This function runs server-side before rendering the page.
 */
export async function generateMetadata({
  params,
}: {
  params: AsyncBlogPageProps;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await fetchPost(slug);

  if (!post) {
    return {
      title: "Blog Not Found – Elio Gerges",
      description: "The blog post you are looking for could not be found.",
    };
  }

  const categoryTitles = post.categories
    ?.map((cat) => cat.title)
    .join(", ") || "blog";

  return {
    title: post.title,
    description: `Explore insights on ${categoryTitles}`,
    keywords: [categoryTitles],
    // Optionally define Open Graph or Twitter card here
    openGraph: {
      title: post.title,
      description: `Explore insights on ${categoryTitles}`,
      images: post.mainImage
        ? [
            {
              url: urlFor(post.mainImage).width(800).url(),
              width: 800,
              height: 600,
            },
          ]
        : undefined,
    },
  };
}

/**
 * The server component for displaying a single blog post.
 */
export default async function BlogPostPage({
  params,
}: {
  params: AsyncBlogPageProps;
}) {
  const { slug } = await params;
  const post = await fetchPost(slug);

  // If no post was found, show a 404 not found page
  if (!post) {
    notFound();
  }

  const categoryTitles =
    post.categories?.map((cat) => cat.title).join(", ") || "";

  // Example of structured data
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    keywords: categoryTitles,
    datePublished: post.publishedAt,
    author: post.author?.name || "Unknown",
  };

  return (
    <main className="w-full px-4 sm:px-6 lg:px-8">
      {/* Inject structured data with dangerouslySetInnerHTML */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article className="mx-auto max-w-3xl pt-32 pb-16">
        {/* Header */}
        <header className="mb-12">
          {/* Categories */}
          {post.categories && post.categories.length > 0 && (
            <div className="mb-5 flex flex-wrap justify-center gap-2">
              {post.categories.map((cat, idx) => (
                <span
                  key={idx}
                  className="rounded-full border border-blue-primary/30 bg-blue-primary/10 px-3 py-1 text-xs font-medium text-blue-primary"
                >
                  {cat.title}
                </span>
              ))}
            </div>
          )}

          <h1 className="text-center font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight tracking-tight text-white">
            {post.title}
          </h1>

          {/* Author + date */}
          <div className="mt-8 flex items-center justify-center gap-3">
            {post.author?.image && (
              <Image
                src={urlFor(post.author.image).width(40).url()}
                alt={post.author.name || "Unknown"}
                className="h-10 w-10 rounded-full border border-white/15"
                width={40}
                height={40}
              />
            )}
            <div className="text-left">
              <p className="text-sm font-medium text-zinc-200">
                {post.author?.name || "Unknown Author"}
              </p>
              <p className="text-xs text-zinc-500">
                {new Date(post.publishedAt).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
            </div>
          </div>

          {post.mainImage && (
            <div className="mt-10 overflow-hidden rounded-2xl border border-white/10">
              <Image
                src={urlFor(post.mainImage).width(1200).url()}
                alt={post.title}
                className="w-full object-cover"
                width={1200}
                height={675}
              />
            </div>
          )}
        </header>

        {/* Main Content */}
        <section className="prose-dark mx-auto max-w-none text-base sm:text-lg leading-relaxed">
          <PortableTextRenderer value={post.body} />
        </section>

        {/* Google Ads (client component) */}
        <div className="my-10 space-y-6">
          <GoogleAd adSlot="content-top-ad" />
          <GoogleAd adSlot="content-bottom-ad" />
        </div>
      </article>

      {/* Related Posts (client component) */}
      <section className="mx-auto mb-20 max-w-6xl">
        <div className="mb-6 flex items-center gap-4">
          <h2 className="font-display text-xl sm:text-2xl font-semibold text-white">
            Related Posts
          </h2>
          <div className="h-px flex-1 bg-gradient-to-r from-white/15 to-transparent" />
        </div>
        <RelatedPosts currentTags={post.categories || []} currentPostId={post._id} />
      </section>
    </main>
  );
}
