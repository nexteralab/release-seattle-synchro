import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import { usePublishedNews } from "#/features/team/news/hooks/use-news-posts";
import type { NewsItem } from "#/features/admin/news/services/news.service";
import { usePublishedPosts } from "#/features/team/blog/hooks/use-blog-posts";
import type { Post } from "#/features/admin/blogs/services/posts.service";
import { CoachesSpotlight } from "#/components/CoachesSpotlight";
import type { BlockProps } from "#/lib/page-blocks";
import { H2 } from "./common";
import { Rich, SiteLink } from "./rich";

// Secciones propias del home (las demás son componentes comunes: ver common.tsx).

const fadeInUp = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number] },
  },
};

const fadeInLeft = {
  hidden: { opacity: 0, x: -80 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.9, ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number] },
  },
};

const fadeInRight = {
  hidden: { opacity: 0, x: 80 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.9, ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number] },
  },
};


function SeeAll({ link }: { link: { label: string; href: string } }) {
  if (!link.label || !link.href) return null;
  return (
    <SiteLink
      href={link.href}
      className="font-bold text-secondary text-[14px] tracking-[1.4px] uppercase hover:underline inline-flex items-center gap-2 shrink-0 pb-2"
    >
      {link.label} <ArrowRight size={14} />
    </SiteLink>
  );
}

export function HomeHero({ p }: { p: BlockProps<"homeHero"> }) {
  return (
      <section aria-label="Hero" className="relative max-h-[80vh] min-h-[1000px] flex items-center justify-center overflow-hidden">
        <figure className="absolute inset-0 m-0">
          <img
            src={p.background.src}
            alt={p.background.alt}
            className="w-full h-full object-cover"
          />
        </figure>
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60" />

        <div className="relative z-10 w-full px-8 md:px-12 max-w-screen-xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Contenido */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeInLeft}
              className="flex flex-col items-center md:items-start gap-6"
            >
              {p.eyebrow && (
                <div className="inline-block rounded-full px-3 py-1 mb-6 bg-[#63AC2354]">
                  <span className="font-bold text-white text-[14px] tracking-[1.4px] uppercase">
                    {p.eyebrow}
                  </span>
                </div>
              )}
              <h1 className="font-bold text-white text-[60px] md:text-[120px] [font-stretch:95%] tracking-[-1.8px] uppercase leading-[80px] md:leading-[100px] text-center md:text-left">
                <Rich text={p.title} />
              </h1>
              <div className="flex flex-col gap-1">
                <p className="font-bold text-white/90 text-[18px] md:text-[25px] max-w-2xl tracking-[-0.5px] leading-[32px] text-center md:text-left">
                  {p.text}
                </p>
              </div>
              <div className="flex flex-wrap gap-4 pt-4 justify-center md:justify-start">
                {p.button.label && p.button.href && <SiteLink
                  href={p.button.href}
                  className="bg-white text-secondary rounded-full px-10 py-4 font-bold text-[14px] tracking-[2.8px] uppercase hover:text-primary border border-secondary hover:border-primary transition-colors inline-flex items-center gap-2"
                >
                  {p.button.label}
                  <ArrowRight size={16} />
                </SiteLink>}
              </div>
            </motion.div>

            {/* Imagen lateral */}
            {p.sideImage.src && <motion.figure
              initial="hidden"
              animate="visible"
              variants={fadeInRight}
              className="lg:flex items-center justify-center m-0 md:pt-16"
            >
              <img
                src={p.sideImage.src}
                alt={p.sideImage.alt}
                className="w-full h-auto max-w-4xl scale-[1.30]"
              />
            </motion.figure>}
          </div>
        </div>

      </section>

  );
}

export function CoachesSection({ p }: { p: BlockProps<"coachesSpotlight"> }) {
  return (
      <section aria-label="Coaches" className={`p-6 md:px-20 md:py-24 ${p.background === 'gray' ? 'bg-[#f5f5f5]' : 'bg-white'}`}>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          className="max-w-screen-lg mx-auto space-y-10"
        >
          <div>
            <h2 className="font-bold text-secondary text-[50px] md:text-[72px] tracking-[-3.6px] uppercase mb-4">
              <Rich text={p.title} />
            </h2>
            <p className="font-regular text-[20px] text-[#171717] md:text-[20px] leading-[32px] max-w-xl">
              {p.text}
            </p>
          </div>
          <CoachesSpotlight />
        </motion.div>
      </section>

  );
}

// ─── Latest News (D1) ─────────────────────────────────────────

function fmtNewsDate(dateStr: string | null): string {
  if (!dateStr) return ''
  return new Date(dateStr).toLocaleDateString('en-US', {
    month: 'long', day: 'numeric', year: 'numeric',
  })
}

export function LatestNews({ p }: { p: BlockProps<'latestNews'> }) {
  const { data: newsList, isLoading } = usePublishedNews()

  if (isLoading) return null
  if (!newsList || newsList.length === 0) return null

  const featured = newsList[0]
  const rest = newsList.slice(1, 3)

  return (
    <section aria-label="Latest News" className={`p-6 md:px-20 md:py-24 ${p.background === 'gray' ? 'bg-[#f5f5f5]' : 'bg-white'}`}>
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeInUp}
        className="max-w-screen-lg mx-auto"
      >
        <div className="flex items-end justify-between mb-12 gap-4">
          <H2 text={p.title} />
          <SeeAll link={p.seeAll} />
        </div>

        <div className={`grid grid-cols-1 ${rest.length > 0 ? 'md:grid-cols-2' : ''} gap-8`}>
          <FeaturedNewsCard news={featured} />

          {rest.length > 0 && (
            <div className="flex flex-col gap-6">
              {rest.map((item) => (
                <SmallNewsCard key={item.id} news={item} />
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </section>
  )
}

function FeaturedNewsCard({ news }: { news: NewsItem }) {
  const label = news.category ?? news.tags?.[0]

  return (
    <Link
      to="/team/news/$slug"
      params={{ slug: news.slug }}
      className="group bg-white block"
    >
      <figure className="m-0 overflow-hidden relative rounded-3xl">
        {news.cover_url ? (
          <img
            src={news.cover_url}
            alt={news.title}
            className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-80 bg-gradient-to-br from-[#0A0A67]/10 to-[#0A0A67]/5 flex items-center justify-center">
            <span className="font-bold text-[#0A0A67]/20 text-[96px] uppercase">
              {news.title.charAt(0)}
            </span>
          </div>
        )}
        {label && (
          <div className="absolute top-4 left-4">
            <span className="bg-white rounded-full px-3 py-1 font-bold text-[#171717] text-[10px] tracking-[1px] uppercase">
              {label}
            </span>
          </div>
        )}
      </figure>
      <div className="pt-6">
        {news.published_at && (
          <time
            dateTime={news.published_at}
            className="font-bold text-secondary text-[12px] tracking-[1.2px] uppercase"
          >
            {fmtNewsDate(news.published_at)}
          </time>
        )}
        <h3 className="font-bold text-secondary text-[24px] tracking-[-1.2px] mt-4 mb-4 group-hover:text-primary transition-colors line-clamp-2">
          {news.title}
        </h3>
        {news.excerpt && (
          <p className="font-medium text-[#171717] text-[16px] leading-[26px] line-clamp-3">
            {news.excerpt}
          </p>
        )}
      </div>
    </Link>
  )
}

function SmallNewsCard({ news }: { news: NewsItem }) {
  return (
    <Link
      to="/team/news/$slug"
      params={{ slug: news.slug }}
      className="group bg-white flex gap-6"
    >
      <figure className="m-0 shrink-0 overflow-hidden rounded-2xl">
        {news.cover_url ? (
          <img
            src={news.cover_url}
            alt={news.title}
            className="w-32 h-32 object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
        ) : (
          <div className="w-32 h-32 bg-gradient-to-br from-[#0A0A67]/10 to-[#0A0A67]/5 flex items-center justify-center">
            <span className="font-bold text-[#0A0A67]/20 text-[40px] uppercase">
              {news.title.charAt(0)}
            </span>
          </div>
        )}
      </figure>
      <div className="flex-1 min-w-0">
        {news.published_at && (
          <time
            dateTime={news.published_at}
            className="font-bold text-secondary text-[12px] tracking-[1.2px] uppercase"
          >
            {fmtNewsDate(news.published_at)}
          </time>
        )}
        <h3 className="font-bold text-secondary text-[16px] tracking-[-0.8px] mt-2 mb-2 group-hover:text-primary transition-colors line-clamp-2">
          {news.title}
        </h3>
        {news.excerpt && (
          <p className="font-medium text-[#171717] text-[14px] leading-[22px] line-clamp-2">
            {news.excerpt}
          </p>
        )}
      </div>
    </Link>
  )
}

// ─── Latest Blog (D1) ─────────────────────────────────────────

export function LatestPosts({ p }: { p: BlockProps<'latestPosts'> }) {
  const { data: posts, isLoading } = usePublishedPosts()

  if (isLoading) return null
  if (!posts || posts.length === 0) return null

  const featured = posts[0]
  const rest = posts.slice(1, 3)

  return (
    <section aria-label="Blog" className={`p-6 md:px-20 md:py-24 ${p.background === 'gray' ? 'bg-[#f5f5f5]' : 'bg-white'}`}>
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeInUp}
        className="max-w-screen-lg mx-auto"
      >
        <div className="flex items-end justify-between mb-12 gap-4">
          <H2 text={p.title} />
          <SeeAll link={p.seeAll} />
        </div>

        <div className={`grid grid-cols-1 ${rest.length > 0 ? 'md:grid-cols-2' : ''} gap-8`}>
          <FeaturedPostCard post={featured} />

          {rest.length > 0 && (
            <div className="flex flex-col gap-6">
              {rest.map((p) => (
                <SmallPostCard key={p.id} post={p} />
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </section>
  )
}

function FeaturedPostCard({ post }: { post: Post }) {
  const label = post.tags?.[0]

  return (
    <Link
      to="/team/blog/$slug"
      params={{ slug: post.slug }}
      className="group block"
    >
      <figure className="m-0 overflow-hidden relative rounded-3xl bg-white">
        {post.cover_url ? (
          <img
            src={post.cover_url}
            alt={post.title}
            className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-80 bg-gradient-to-br from-[#0A0A67]/10 to-[#0A0A67]/5 flex items-center justify-center">
            <span className="font-bold text-[#0A0A67]/20 text-[96px] uppercase">
              {post.title.charAt(0)}
            </span>
          </div>
        )}
        {label && (
          <div className="absolute top-4 left-4">
            <span className="bg-[#0A0A67] text-white rounded-full px-3 py-1 font-bold text-[10px] tracking-[1px] uppercase">
              {label}
            </span>
          </div>
        )}
      </figure>
      <div className="pt-6">
        {post.published_at && (
          <time
            dateTime={post.published_at}
            className="font-bold text-secondary text-[12px] tracking-[1.2px] uppercase"
          >
            {fmtNewsDate(post.published_at)}
          </time>
        )}
        <h3 className="font-bold text-secondary text-[24px] tracking-[-1.2px] mt-4 mb-4 group-hover:text-primary transition-colors line-clamp-2">
          {post.title}
        </h3>
        {post.excerpt && (
          <p className="font-medium text-[#171717] text-[16px] leading-[26px] line-clamp-3">
            {post.excerpt}
          </p>
        )}
        <span className="inline-flex items-center gap-2 mt-4 font-bold text-secondary text-[12px] tracking-[1.2px] uppercase group-hover:gap-3 transition-all">
          Read More
          <ArrowRight size={12} />
        </span>
      </div>
    </Link>
  )
}

function SmallPostCard({ post }: { post: Post }) {
  const label = post.tags?.[0]

  return (
    <Link
      to="/team/blog/$slug"
      params={{ slug: post.slug }}
      className="group flex gap-6"
    >
      <figure className="m-0 shrink-0 overflow-hidden rounded-2xl bg-white">
        {post.cover_url ? (
          <img
            src={post.cover_url}
            alt={post.title}
            className="w-32 h-32 object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
        ) : (
          <div className="w-32 h-32 bg-gradient-to-br from-[#0A0A67]/10 to-[#0A0A67]/5 flex items-center justify-center">
            <span className="font-bold text-[#0A0A67]/20 text-[40px] uppercase">
              {post.title.charAt(0)}
            </span>
          </div>
        )}
      </figure>
      <div className="flex-1 min-w-0">
        {label && (
          <span className="inline-block font-bold text-[#0A0A67] text-[10px] tracking-[1px] uppercase mb-1">
            {label}
          </span>
        )}
        <h3 className="font-bold text-secondary text-[16px] tracking-[-0.8px] mt-1 mb-2 group-hover:text-primary transition-colors line-clamp-2">
          {post.title}
        </h3>
        {post.excerpt && (
          <p className="font-medium text-[#171717] text-[14px] leading-[22px] line-clamp-2">
            {post.excerpt}
          </p>
        )}
      </div>
    </Link>
  )
}

