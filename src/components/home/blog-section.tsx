import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { StaggerGrid, StaggerItem } from "@/components/home/motion-effects";

interface BlogPost {
  id: string;
  image: string;
  imageAlt: string;
  badge: string;
  date: string;
  title: string;
  summary: string;
  href: string;
}

const BLOG_POSTS: BlogPost[] = [
  {
    id: "what-is-smm-panel-2024",
    image: "/images/blogs-images/Photo.png",
    imageAlt: "3D glowing blue and purple brain illustration",
    badge: "Case Study",
    date: "Sunday, 28 July 2024",
    title: "What is SMM Panel? Why SMM Panels are important in 2024?",
    summary:
      "In today's digital age, Social Media Marketing (SMM) is a crucial part of any marketing strategy. A Social Media Marketing panel (SMM Panel) can...",
    href: "#blog",
  },
  {
    id: "tiktok-smm-panel-thailand",
    image: "/images/blogs-images/img.png",
    imageAlt: "Pastel purple and blue 3D cubes with golden rings",
    badge: "Marketing",
    date: "Sunday, 28 July 2024",
    title:
      "Buy The Best and Cheapest TikTok SMM Panel Service in Thailand from...",
    summary:
      "Welcome to the most complete guide on TikTok SMM Panels! If you want to expand your TikTok presence, gain more followers, likes, views, and comments...",
    href: "#blog",
  },
  {
    id: "facebook-smm-panel-bangladesh",
    image: "/images/blogs-images/nenad-novakovic-L2QB-rG5NM0-unsplash 1.png",
    imageAlt: "Purple and blue glowing 3D geometric crystal",
    badge: "Case Study",
    date: "Sunday, 28 July 2024",
    title:
      "Complete Guideline to Buy the Best and Cheapest Facebook SMM Panel Service in Bangladesh",
    summary:
      "Are you trying to increase your Facebook presence? A Facebook SMM panel might just be the secret weapon that you need to brighten your online visibility...",
    href: "#blog",
  },
];

export function BlogSection() {
  return (
    <section
      aria-labelledby="recent-blog-title"
      className="relative isolate overflow-hidden bg-background py-16 text-foreground dark:bg-[#050404] sm:py-20 lg:py-24"
      id="blog"
    >
      <div className="home-container relative z-10">
        {/* Section Header */}
        <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
          {/* Sparkles */}
          <div aria-hidden="true" className="mb-3 h-[1.875rem] w-[6.125rem]">
            <Image
              alt=""
              className="block h-full w-full dark:hidden"
              height={30}
              src="/images/sparkling-for-lignt.png"
              width={98}
            />
            <Image
              alt=""
              className="hidden h-full w-full dark:block"
              height={30}
              src="/images/sparkling-for-dark.png"
              width={98}
            />
          </div>

          {/* Eyebrow Badge */}
          <span className="rounded-md border border-brand/35 bg-surface-raised px-3.5 py-1 font-mono text-[0.7rem] font-medium tracking-[0.12em] text-brand dark:bg-[#1a130e]/90">
            Our Blogs
          </span>

          {/* Heading */}
          <h2
            className="mt-4 font-heading text-[clamp(1.6rem,2.7vw,2.15rem)] font-bold leading-[1.24] text-foreground"
            id="recent-blog-title"
          >
            Recently Posted <span className="text-brand">Blog</span>
          </h2>

          {/* Two-line Subtitle */}
          <p className="mt-3 max-w-xl font-sans text-[13px] font-medium leading-[1.65] text-text-muted sm:text-[13.5px]">
            Explore practical guides on our SMM services, proven growth
            strategies,
            <br className="hidden sm:inline" /> and real campaign results to help
            your brand scale faster.
          </p>
        </div>

        {/* Three Equal-Width Blog Cards */}
        <StaggerGrid className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {BLOG_POSTS.map((post) => (
            <StaggerItem key={post.id}>
            <article className="flex flex-col">
              {/* Thumbnail */}
              <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-brand/15 bg-surface-raised dark:border-white/10">
                <Image
                  alt={post.imageAlt}
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
                  fill
                  sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
                  src={post.image}
                />
                <span className="absolute right-3.5 bottom-3.5 rounded-full bg-white/95 px-3 py-1 font-sans text-[11px] font-semibold leading-none text-brand shadow-xs">
                  {post.badge}
                </span>
              </div>

              {/* Meta Date */}
              <time className="mt-4 font-sans text-[12px] font-medium text-brand">
                {post.date}
              </time>

              {/* Title */}
              <h3 className="mt-2 font-sans text-[16.5px] font-bold leading-[1.4] text-foreground sm:text-[17.5px]">
                {post.title}
              </h3>

              {/* Summary */}
              <p className="mt-2.5 flex-1 font-sans text-[12.5px] font-normal leading-[1.65] text-text-muted sm:text-[13px]">
                {post.summary}
              </p>

              {/* Read More Link */}
              <div className="mt-4">
                <Link
                  className="inline-flex items-center gap-1.5 font-sans text-[12.5px] font-semibold text-brand transition-colors hover:text-brand-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                  href={post.href}
                >
                  Read More
                  <ArrowUpRight aria-hidden="true" className="size-3.5" />
                </Link>
              </div>
            </article>
            </StaggerItem>
          ))}
        </StaggerGrid>

        {/* Bottom CTA */}
        <div className="mt-12 flex justify-center">
          <Link
            className="home-primary-link min-h-0 gap-2 rounded-lg px-6 py-3 font-sans text-[14px] font-semibold leading-[150%]"
            href="#blog"
          >
            View Out all Blog Post
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
