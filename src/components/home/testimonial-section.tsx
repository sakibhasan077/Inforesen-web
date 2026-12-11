"use client";

import "swiper/css";

import { Star } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Swiper as SwiperInstance } from "swiper";
import { A11y, Keyboard } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  avatar: string;
  quote: string;
}

const testimonials: TestimonialItem[] = [
  {
    id: "sample-agency-manager",
    name: "Sample Client",
    role: "Agency Manager (Demo)",
    avatar: "/images/testimonials/avatar-3.jpg",
    quote:
      "Sample review: Managing multiple client campaigns is much smoother with bulk order tracking, fast start times, and transparent pricing across platforms.",
  },
  {
    id: "zin-min-khant",
    name: "Zin Min Khant",
    role: "Business Owner",
    avatar: "/images/testimonials/avatar-1.jpg",
    quote:
      "I've been using Inforisen's SMM panel services for a few months now, and the results blow me away. My social media following has grown significantly, and the engagement on my posts has skyrocketed. Thank you for delivering such amazing results!",
  },
  {
    id: "emily",
    name: "Emily",
    role: "Social Media Influencer",
    avatar: "/images/testimonials/avatar-2.jpg",
    quote:
      "I've been using Inforisen's SMM panel services for a few months now, and the results blow me away. My social media following has grown significantly, and the engagement on my posts has skyrocketed. Thank you for delivering such amazing results!",
  },
  {
    id: "sample-reseller",
    name: "Sample Reviewer",
    role: "Digital Reseller (Demo)",
    avatar: "/images/testimonials/avatar-4.jpg",
    quote:
      "Sample review: API integration and wholesale rates helped our team automate daily orders reliably while keeping support response times under a few minutes.",
  },
  {
    id: "sample-creator",
    name: "Sample Creator",
    role: "Content Producer (Demo)",
    avatar: "/images/testimonials/avatar-3.jpg",
    quote:
      "Sample review: Gradual drip-feed delivery keeps channel growth looking natural, and the dashboard makes monitoring refills and balances straightforward.",
  },
  {
    id: "sample-partner",
    name: "Sample Partner",
    role: "E-commerce Lead (Demo)",
    avatar: "/images/testimonials/avatar-4.jpg",
    quote:
      "Sample review: Local and international payment options made funding effortless, and every campaign started quickly with clear delivery estimates.",
  },
];

const stars = [0, 1, 2, 3, 4];
const tickPositions = [20, 40, 60, 80];

export function TestimonialSection() {
  const swiperRef = useRef<SwiperInstance | null>(null);
  const [activeIndex, setActiveIndex] = useState(1);
  const [visibleSlides, setVisibleSlides] = useState(2);

  const syncSwiperMetrics = useCallback((swiper: SwiperInstance) => {
    const perView =
      typeof swiper.params.slidesPerView === "number"
        ? swiper.params.slidesPerView
        : 2;
    setVisibleSlides(perView);
    setActiveIndex(swiper.activeIndex);
  }, []);

  useEffect(() => {
    const swiper = swiperRef.current;
    if (!swiper) return;
    const handleResize = () => syncSwiperMetrics(swiper);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [syncSwiperMetrics]);

  const maxIndex = Math.max(1, testimonials.length - visibleSlides);
  const progressPercent = Math.min(100, Math.max(0, (activeIndex / maxIndex) * 100));

  const handleTrackClick = (event: React.MouseEvent<HTMLDivElement>) => {
    const swiper = swiperRef.current;
    if (!swiper) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
    const targetIndex = Math.round(ratio * maxIndex);
    swiper.slideTo(targetIndex);
  };

  return (
    <section
      aria-labelledby="testimonial-title"
      className="relative isolate overflow-hidden bg-background py-16 text-foreground sm:py-20 lg:py-24"
    >
      {/* Subtle ambient glow matching Figma */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 h-[360px] -translate-y-1/2 bg-[radial-gradient(ellipse_55%_45%_at_50%_50%,rgba(254,113,31,0.06),transparent_72%)] dark:bg-[radial-gradient(ellipse_55%_45%_at_50%_50%,rgba(254,113,31,0.11),transparent_72%)]"
      />

      {/* Centered Section Header */}
      <div className="mx-auto flex max-w-[var(--layout-content-width)] flex-col items-center px-[var(--layout-page-gutter)] text-center">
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

        <span className="rounded-md border border-brand/35 bg-surface-raised px-3.5 py-1 font-mono text-[0.7rem] font-medium tracking-[0.12em] text-brand">
          Testimonial
        </span>

        <h2
          className="mt-4 font-heading text-[clamp(1.5rem,2.5vw,2rem)] font-bold leading-[1.22] text-foreground"
          id="testimonial-title"
        >
          Client feedback on our
          <br />
          <span className="text-brand">Cheap SMM Panel Services</span>
        </h2>

        <p className="mt-3 max-w-[650px] text-[0.8125rem] leading-[1.6] text-text-muted sm:text-[0.875rem]">
          Nothing speaks louder than the voices of satisfied customers. At Inforisen, we pride ourselves on
          <br className="hidden sm:inline" /> the positive impacts we&apos;ve made on our clients.
        </p>
      </div>

      {/* Carousel with 2 centered full cards + partially visible faded edge cards */}
      <div className="relative mt-11 w-full overflow-hidden sm:mt-12">
        {/* Edge fade overlays */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-background via-background/80 to-transparent sm:w-28 lg:w-52"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-background via-background/80 to-transparent sm:w-28 lg:w-52"
        />

        <div className="mx-auto w-full max-w-[300px] sm:max-w-[640px] lg:max-w-[900px]">
          <Swiper
            breakpoints={{
              640: {
                slidesPerView: 2,
                spaceBetween: 20,
              },
              1024: {
                slidesPerView: 2,
                spaceBetween: 24,
              },
            }}
            className="!overflow-visible"
            grabCursor
            initialSlide={1}
            keyboard={{ enabled: true }}
            modules={[Keyboard, A11y]}
            onBreakpoint={(swiper) => syncSwiperMetrics(swiper)}
            onSlideChange={(swiper) => syncSwiperMetrics(swiper)}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
              syncSwiperMetrics(swiper);
            }}
            slidesPerView={1}
            spaceBetween={16}
            speed={500}
          >
            {testimonials.map((item, idx) => {
              const isCenteredVisible =
                idx >= activeIndex && idx < activeIndex + visibleSlides;

              return (
                <SwiperSlide className="!h-auto" key={item.id}>
                  <article
                    className={`flex h-full flex-col transition-opacity duration-300 ${
                      isCenteredVisible ? "opacity-100" : "opacity-45"
                    }`}
                  >
                    {/* Speech Bubble Card */}
                    <div className="relative flex-1 rounded-[14px] border border-brand/35 bg-card/95 px-6 pb-7 pt-6 shadow-[0_12px_34px_rgba(15,10,6,0.06)] dark:border-[#FE711F]/45 dark:bg-[linear-gradient(180deg,rgba(254,113,31,0.07)_0%,rgba(12,10,9,0.96)_42%,#080706_100%)] dark:shadow-[0_18px_44px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(254,113,31,0.14)]">
                      {/* Top-left 5-star pill */}
                      <div
                        aria-label="5 out of 5 stars"
                        className="inline-flex items-center gap-1 rounded-md border border-black/10 bg-[#1B1918] px-2.5 py-1.5 dark:border-white/10 dark:bg-white/[0.06]"
                      >
                        {stars.map((starIdx) => (
                          <Star
                            aria-hidden="true"
                            className="h-3.5 w-3.5 fill-white text-white"
                            key={starIdx}
                          />
                        ))}
                      </div>

                      {/* Review text */}
                      <p className="mt-5 min-h-[5.4rem] text-[0.78rem] leading-[1.68] text-text-muted dark:text-[#CFC9C4] sm:text-[0.8125rem]">
                        {item.quote}
                      </p>

                      {/* Speech-bubble pointer */}
                      <span
                        aria-hidden="true"
                        className="absolute -bottom-[7px] left-[28px] h-3.5 w-3.5 rotate-45 border-b border-r border-brand/35 bg-card dark:border-[#FE711F]/45 dark:bg-[#080706]"
                      />
                    </div>

                    {/* Author row */}
                    <div className="mt-4 flex items-center gap-3 pl-2">
                      <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border-[1.5px] border-brand/85 bg-surface-raised">
                        <Image
                          alt={item.name}
                          className="h-full w-full object-cover grayscale"
                          height={44}
                          src={item.avatar}
                          width={44}
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-[0.8125rem] font-semibold leading-tight text-brand">
                          {item.name}
                        </p>
                        <p className="mt-0.5 truncate text-[0.72rem] leading-tight text-text-muted">
                          {item.role}
                        </p>
                      </div>
                    </div>
                  </article>
                </SwiperSlide>
              );
            })}
          </Swiper>
        </div>
      </div>

      {/* Bottom Progress Indicator */}
      <div className="mx-auto mt-10 w-full max-w-[300px] px-2 sm:max-w-[560px] lg:max-w-[740px]">
        <div
          aria-label="Testimonial carousel progress"
          aria-valuemax={maxIndex}
          aria-valuemin={0}
          aria-valuenow={activeIndex}
          className="relative flex h-6 w-full cursor-pointer items-center"
          onClick={handleTrackClick}
          role="slider"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") swiperRef.current?.slideNext();
            if (e.key === "ArrowLeft") swiperRef.current?.slidePrev();
          }}
        >
          {/* Base track */}
          <div className="relative h-[3px] w-full rounded-full bg-black/15 dark:bg-white/15">
            {/* Vertical tick marks */}
            {tickPositions.map((tick) => (
              <span
                aria-hidden="true"
                className="absolute top-1/2 h-2.5 w-px -translate-x-1/2 -translate-y-1/2 bg-black/25 dark:bg-white/25"
                key={tick}
                style={{ left: `${tick}%` }}
              />
            ))}

            {/* Green-to-orange gradient fill */}
            <div
              className="pointer-events-none absolute left-0 top-1/2 h-[3px] -translate-y-1/2 rounded-full bg-gradient-to-r from-[#4ADE80] via-[#FBBF24] to-[#FE711F] transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />

            {/* Circular handle */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-brand bg-background shadow-[0_0_8px_rgba(254,113,31,0.45)] transition-all duration-300"
              style={{ left: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
