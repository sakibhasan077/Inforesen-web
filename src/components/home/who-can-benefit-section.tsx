"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Minus, Plus } from "lucide-react";
import { Reveal } from "@/components/home/motion-effects";

interface BenefitItem {
  id: string;
  title: string;
  description: string;
}

const BENEFIT_ITEMS: BenefitItem[] = [
  {
    id: "agencies",
    title: "Digital Marketing Agencies",
    description:
      "Running campaigns for multiple clients means bulk orders across different platforms every day. One unreliable SMM panel provider delays everything, and your clients notice. Our panel provides agencies with full API integration, mass ordering, and wholesale pricing, so every client order is processed from a single dashboard without manual entry: more volume, less friction, better margins.",
  },
  {
    id: "ecommerce",
    title: "E-commerce & Local Businesses",
    description:
      "Build immediate social proof for your storefront, product launches, and local brand pages. With services starting from $0.01, a 100-unit minimum, and 25+ country-targeted options, businesses can boost visibility across Instagram, Facebook, TikTok, and website traffic without agency overhead.",
  },
  {
    id: "influencers",
    title: "Influencers & Content Creators",
    description:
      "Maintain consistent momentum between uploads and brand collaborations with natural-looking engagement and automated drip-feed delivery. Most orders start within 1 minute, helping creators strengthen reach while avoiding sudden unnatural spikes.",
  },
  {
    id: "musicians",
    title: "Musicians & Artists",
    description:
      "Promote new tracks, music videos, and tour announcements across Spotify, YouTube, Instagram, and TikTok from one dashboard. Pair targeted regional delivery with transparent delivery speeds to build traction around every release.",
  },
  {
    id: "startups",
    title: "Startups & New Brands",
    description:
      "Establish credibility early without stretching your marketing budget. Test campaigns with low minimum orders, track live delivery status, and scale winning channels smoothly with wholesale rates and 24/7 support.",
  },
  {
    id: "nonprofits",
    title: "Non-Profits & Event Organisers",
    description:
      "Amplify awareness campaigns, fundraisers, and live events quickly across multiple social platforms. Mass ordering and verified payment options make it simple to reach wider audiences on tight timelines.",
  },
];

const WAVE_PATHS = [
  "M -80 65 C 210 -20, 440 245, 760 155 C 1030 80, 1210 15, 1520 120",
  "M -80 95 C 220 10, 445 270, 765 180 C 1035 105, 1215 40, 1520 145",
  "M -80 125 C 230 40, 450 295, 770 205 C 1040 130, 1220 65, 1520 170",
  "M -80 155 C 240 70, 455 320, 775 230 C 1045 155, 1225 90, 1520 195",
  "M -80 185 C 250 100, 460 345, 780 255 C 1050 180, 1230 115, 1520 220",
  "M -80 215 C 260 130, 465 370, 785 280 C 1055 205, 1235 140, 1520 245",
  "M -80 245 C 270 160, 470 395, 790 305 C 1060 230, 1240 165, 1520 270",
  "M -80 275 C 280 190, 475 420, 795 330 C 1065 255, 1245 190, 1520 295",
  "M -80 305 C 290 220, 480 445, 800 355 C 1070 280, 1250 215, 1520 320",
  "M -80 335 C 300 250, 485 470, 805 380 C 1075 305, 1255 240, 1520 345",
  "M -80 365 C 310 280, 490 495, 810 405 C 1080 330, 1260 265, 1520 370",
  "M -80 395 C 320 310, 495 520, 815 430 C 1085 355, 1265 290, 1520 395",
];

export function WhoCanBenefitSection() {
  const [openId, setOpenId] = useState<string>("agencies");

  return (
    <section
      aria-labelledby="who-can-benefit-title"
      className="relative isolate overflow-hidden bg-background py-16 text-foreground sm:py-20 lg:py-24"
    >
      {/* Flowing contour wave lines background (custom SVG fallback; whoCanBenifit.png not in repo) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <svg
          className="h-full w-full text-brand opacity-[0.18] dark:opacity-[0.22]"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 1440 520"
          xmlns="http://www.w3.org/2000/svg"
        >
          {WAVE_PATHS.map((d, index) => (
            <path
              d={d}
              key={index}
              stroke="currentColor"
              strokeOpacity={0.35 + (index % 4) * 0.14}
              strokeWidth="1"
            />
          ))}
        </svg>
      </div>

      <div className="home-container relative z-10">
        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:gap-12 xl:gap-16">
          {/* Left Column: Header, Description & CTA */}
          <Reveal className="flex flex-col items-start text-left lg:pt-4">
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
              Who can benefit
            </span>

            {/* Heading */}
            <h2
              className="mt-4 font-heading text-[clamp(1.5rem,2.4vw,1.95rem)] font-bold leading-[1.28] text-foreground"
              id="who-can-benefit-title"
            >
              <span className="text-brand">Who Can Benefit</span> From
              <br />
              Our SMM Services?
            </h2>

            {/* Three-line Description */}
            <p className="mt-4 max-w-[23.5rem] font-sans text-[13.5px] font-medium leading-[1.68] text-text-muted sm:text-[14px]">
              From solo creators to large agencies, our panel serves anyone who
              needs faster, more reliable social media growth at a price that
              makes sense for their budget.
            </p>

            {/* CTA */}
            <div className="mt-8">
              <Link
                className="home-primary-link min-h-0 gap-2 rounded-lg px-6 py-3 font-sans text-[14.5px] font-semibold leading-[150%]"
                href="#contact"
              >
                Don&apos;t Wait
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
          </Reveal>

          {/* Right Column: Interactive Accordion */}
          <div className="w-full">
            <div className="space-y-0">
              {BENEFIT_ITEMS.map((item) => {
                const isOpen = openId === item.id;
                const buttonId = `benefit-trigger-${item.id}`;
                const panelId = `benefit-panel-${item.id}`;

                return (
                  <div
                    className={
                      isOpen
                        ? "rounded-xl bg-gradient-to-br from-[#f96b1a] via-[#f15e12] to-[#df4e09] px-6 py-5 text-white shadow-[0_14px_34px_rgba(254,113,31,0.28)] transition-all duration-300"
                        : "border-b border-brand/20 bg-transparent px-4 py-4 transition-colors duration-200 dark:border-white/12"
                    }
                    key={item.id}
                  >
                    <button
                      aria-controls={panelId}
                      aria-expanded={isOpen}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                      id={buttonId}
                      onClick={() =>
                        setOpenId((prev) => (prev === item.id ? "" : item.id))
                      }
                      type="button"
                    >
                      <span
                        className={
                          isOpen
                            ? "font-sans text-[20px] font-semibold leading-[1.35] text-white"
                            : "font-sans text-[20px] font-semibold leading-[1.35] text-foreground transition-colors hover:text-brand"
                        }
                      >
                        {item.title}
                      </span>

                      <span
                        aria-hidden="true"
                        className={
                          isOpen
                            ? "flex size-6 shrink-0 items-center justify-center rounded-[5px] bg-white text-[#e5530c] shadow-sm"
                            : "flex size-6 shrink-0 items-center justify-center rounded-[5px] bg-gradient-to-br from-[#ff7a29] to-[#e5530c] text-[#1a0a00] shadow-xs dark:text-[#160800]"
                        }
                      >
                        {isOpen ? (
                          <Minus className="size-3.5 stroke-[2.5]" />
                        ) : (
                          <Plus className="size-3.5 stroke-[2.5]" />
                        )}
                      </span>
                    </button>

                    <div
                      aria-labelledby={buttonId}
                      className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                        isOpen
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      }`}
                      id={panelId}
                      role="region"
                    >
                      <div className="overflow-hidden">
                        <p className="pt-3 pr-2 font-sans text-[12.5px] font-normal leading-[1.68] text-white/90 sm:text-[13px]">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
