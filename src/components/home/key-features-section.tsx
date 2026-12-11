"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Swiper as SwiperType } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

interface FeatureItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  alt: string;
}

const features: FeatureItem[] = [
  {
    id: "api-integration",
    title: "API Integration",
    description:
      "Free REST API with JSON responses for automating orders, checking statuses, managing refills, and viewing balances.",
    icon: "/images/key-feature-api-integration-smm-panel.png",
    alt: "API Integration icon",
  },
  {
    id: "mass-order",
    title: "Mass Order",
    description:
      "Submit multiple links across multiple platforms at once with wholesale pricing and no volume limit.",
    icon: "/images/key-feature-massorder-smm-panel.png",
    alt: "Mass Order icon",
  },
  {
    id: "drip-feed-system",
    title: "Drip Feed System",
    description:
      "Automatically deliver large orders gradually to create natural growth and avoid sudden spikes.",
    icon: "/images/key-feature-clock-icon.png",
    alt: "Drip Feed System icon",
  },
  {
    id: "global-services",
    title: "4,500+ Global Services",
    description:
      "Explore 4,500+ services across 12+ platforms with real-time pricing, delivery stats, and over 1.1M completed orders.",
    icon: "/images/counter-package.png",
    alt: "Global Services icon",
  },
  {
    id: "real-time-tracking",
    title: "Real-Time Order Tracking",
    description:
      "Select your service, enter your details, and track real-time order progress directly from your dashboard.",
    icon: "/images/counter-clipboard.png",
    alt: "Real-Time Order Tracking icon",
  },
  {
    id: "dedicated-support",
    title: "24/7 Support & Tickets",
    description:
      "Dedicated support backed by 10,500+ resolved tickets to help resellers, creators, and agencies keep campaigns running.",
    icon: "/images/counter-technical-support.png",
    alt: "Support and Tickets icon",
  },
];

export function KeyFeaturesSection() {
  const swiperRef = useRef<SwiperType | null>(null);
  const [progress, setProgress] = useState(0);
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);

  const syncState = (swiper: SwiperType) => {
    setProgress(swiper.progress);
    setIsBeginning(swiper.isBeginning);
    setIsEnd(swiper.isEnd);
  };

  // Fill percentage: starts at ~33% on slide 0 and reaches 100% at the last slide
  const progressPercent = Math.min(100, Math.max(33, Math.round(33 + progress * 67)));

  return (
    <section
      aria-labelledby="key-features-title"
      className="relative isolate overflow-hidden bg-background py-16 text-foreground sm:py-20 lg:py-24"
    >
      {/* Subtle warm ambient glow on the right side matching Figma */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/2 h-[34rem] w-[34rem] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgb(254_113_31/0.08),transparent_68%)] blur-3xl dark:bg-[radial-gradient(circle,rgb(254_113_31/0.14),transparent_68%)]"
      />

      <div className="home-container relative z-10">
        {/* Header */}
        <div className="flex flex-col items-center text-center">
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
          <span className="rounded-md border border-brand/35 bg-surface-raised px-3 py-1 font-mono text-[0.7rem] font-medium tracking-[0.12em] text-brand">
            Key Features
          </span>

          {/* Heading */}
          <h2
            className="mt-4 font-heading text-[clamp(1.5rem,2.4vw,1.875rem)] font-bold leading-tight text-foreground"
            id="key-features-title"
          >
            Key Features of <span className="text-brand">Our SMM Panel</span>
          </h2>

          {/* Subtitle */}
          <p className="mx-auto mt-4 max-w-[44rem] font-sans text-[13.5px] font-medium leading-[1.65] text-text-muted sm:text-[14px]">
            From API integration to drip-feed control, every feature in our SMM panel is built to give
            <br className="hidden sm:inline" />{" "}
            resellers, creators, and agencies full control over how their orders run.
          </p>
        </div>

        {/* Swiper Carousel */}
        <div className="mt-12">
          <Swiper
            breakpoints={{
              640: {
                slidesPerView: 2,
                spaceBetween: 20,
              },
              1024: {
                slidesPerView: 3,
                spaceBetween: 24,
              },
            }}
            className="!overflow-hidden"
            grabCursor
            onSlideChange={syncState}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
              syncState(swiper);
            }}
            slidesPerView={1}
            spaceBetween={16}
            speed={450}
          >
            {features.map((feature) => (
              <SwiperSlide className="!h-auto" key={feature.id}>
                <article className="flex h-full min-h-[16.5rem] flex-col rounded-2xl border border-brand/50 bg-gradient-to-br from-white via-[#fffaf6] to-[#fff3e8] p-7 shadow-[0_6px_24px_rgb(254_113_31/0.07)] transition-[border-color,transform,box-shadow] duration-300 hover:-translate-y-1 hover:border-brand hover:shadow-[0_12px_28px_rgb(254_113_31/0.12)] dark:border-brand/45 dark:from-[#24201e]/95 dark:via-[#1d1a18]/95 dark:to-[#171413]/95 dark:shadow-[inset_0_1px_0_rgb(255_255_255/0.04)] dark:hover:border-brand/80 sm:p-8 motion-reduce:transform-none motion-reduce:transition-none">
                  {/* Small Square Icon Container */}
                  <div className="mb-6 flex size-14 items-center justify-center rounded-xl border border-brand/55 bg-surface-raised shadow-[inset_0_1px_4px_rgb(254_113_31/0.12)] dark:bg-[#171413] dark:shadow-[inset_0_2px_8px_rgb(0_0_0/0.6)]">
                    <Image
                      alt={feature.alt}
                      className="size-9 object-contain"
                      height={36}
                      src={feature.icon}
                      width={36}
                    />
                  </div>

                  {/* Feature Title */}
                  <h3 className="font-sans text-[1.0625rem] font-semibold leading-snug text-brand">
                    {feature.title}
                  </h3>

                  {/* Feature Description */}
                  <p className="mt-2.5 font-sans text-[13.5px] leading-[1.65] text-text-muted">
                    {feature.description}
                  </p>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Centered Carousel Controls */}
          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              aria-label="Previous feature"
              className="inline-flex size-8 items-center justify-center rounded-full text-brand transition-opacity hover:bg-surface-raised focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:text-text-muted/45"
              disabled={isBeginning}
              onClick={() => swiperRef.current?.slidePrev()}
              type="button"
            >
              <ChevronLeft aria-hidden="true" className="size-4" />
            </button>

            <div
              aria-hidden="true"
              className="h-1 w-14 overflow-hidden rounded-full bg-surface-warm dark:bg-white/15"
            >
              <div
                className="h-full rounded-full bg-brand transition-[width] duration-300 ease-out"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            <button
              aria-label="Next feature"
              className="inline-flex size-8 items-center justify-center rounded-full text-brand transition-opacity hover:bg-surface-raised focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:text-text-muted/45"
              disabled={isEnd}
              onClick={() => swiperRef.current?.slideNext()}
              type="button"
            >
              <ChevronRight aria-hidden="true" className="size-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
