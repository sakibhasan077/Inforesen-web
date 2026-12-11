"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Minus, Plus } from "lucide-react";
import { Reveal } from "@/components/home/motion-effects";

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: "what-is-smm-panel",
    question: "What is an SMM panel?",
    answer:
      "An SMM panel is an online platform where you can purchase social media services, such as followers, likes, views, comments, and watch time, for platforms like Instagram, TikTok, YouTube, Facebook, and others. Resellers, agencies, and creators use SMM panels to grow social media accounts quickly and at a lower cost than traditional marketing.",
  },
  {
    id: "account-safety",
    question: "Is my account safe? Do you need my password?",
    answer:
      "Yes, your account stays safe. We never ask for your social media passwords or bank details. You only need to provide the public profile or post link for the service you want to order.",
  },
  {
    id: "delivery-speed",
    question: "How fast does delivery start?",
    answer:
      "Most orders begin within 1 minute of placement. Every service page lists its estimated start time and delivery speed upfront so you know what to expect before ordering.",
  },
  {
    id: "refills",
    question: "Do you offer refills?",
    answer:
      "Yes. Eligible services include refill coverage if engagement drops within the stated refill window, and you can track or request refills directly from your dashboard.",
  },
  {
    id: "refunds",
    question: "Can I get a refund?",
    answer:
      "Yes. Eligible failed, partial, or payment-issue orders are refunded directly to your panel balance within 12 hours after submitting a request from your dashboard or support.",
  },
  {
    id: "drip-feed",
    question: "What is drip feed delivery?",
    answer:
      "Drip feed delivery splits a larger order into smaller batches delivered gradually over time, helping growth look natural and avoiding sudden spikes on your account.",
  },
  {
    id: "minimum-order",
    question: "What is the minimum order?",
    answer:
      "Services start from $0.01, with a minimum order of 100 units on most services so you can test any campaign without overspending.",
  },
];

export function FaqSection() {
  const [openId, setOpenId] = useState<string>("what-is-smm-panel");

  return (
    <section
      aria-labelledby="faq-section-title"
      className="relative isolate overflow-hidden  py-16 text-white sm:py-20 lg:py-24 bg-[url('/images/FAQ-bg.png')] bg-cover bg-center"
      id="faq"
    >
      {/* Section Background Image + Theme-Aware Scrim */}
      {/* <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <Image
          alt=""
          className="object-cover object-left opacity-15 dark:opacity-95"
          fill
          priority={false}
          sizes="100vw"
          src="/images/FAQ-bg.png"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/80 to-background dark:from-[#040404]/90 dark:via-black/45 dark:to-[#040404]/95" />
        <div className="absolute inset-0 hidden bg-gradient-to-r from-black/50 via-black/35 to-black/75 dark:block" />
      </div> */}

      <div className="home-container relative z-10">
        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:gap-12 xl:gap-16">
          {/* Left Column: Introduction */}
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
            <span className="rounded-md border border-brand/35 bg-surface-raised px-3 py-1 font-mono text-[0.7rem] font-medium tracking-[0.12em] text-brand dark:bg-[#1a130e]/90">
              Frequently Asked Questions
            </span>

            {/* Heading */}
            <h2
              className="mt-4 font-heading text-[clamp(1.5rem,2.4vw,1.95rem)] font-bold leading-[1.28] text-foreground"
              id="faq-section-title"
            >
              <span className="text-brand">Most Asked Questions</span>
              <br />
              <span className="text-[#F7F2F2]">On Our SMM Panel</span>

            </h2>

            {/* Subtitle */}
            <p className="mt-4 max-w-[22.5rem] font-sans text-[13.5px] font-medium leading-[1.68] text-[#D2D2D2] sm:text-[14px]">
              See our answers to the most asked questions about SMM panels.
            </p>

            {/* CTA */}
            <div className="mt-8">
              <Link
                className="home-primary-link min-h-0 gap-2 rounded-lg px-6 py-3 font-sans text-[14.5px] font-semibold leading-[150%]"
                href="#contact"
              >
                Contact Us
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
          </Reveal>

          {/* Right Column: Interactive Accordion */}
          <div className="w-full">
            <div className="space-y-0">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openId === item.id;
                const buttonId = `faq-trigger-${item.id}`;
                const panelId = `faq-panel-${item.id}`;

                return (
                  <div
                    className={
                      isOpen
                        ? "rounded-xl bg-gradient-to-br from-[#f96b1a] via-[#f15e12] to-[#df4e09] px-6 py-5 text-white shadow-[0_14px_34px_rgba(254,113,31,0.28)] transition-all duration-300"
                        : "border-b border-brand/25 bg-transparent px-4 py-4 transition-colors duration-200 dark:border-[#6a3b1f]/65"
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
                            ? "font-sans text-[17px] font-semibold leading-[1.35] text-white sm:text-[18px]"
                            : "font-sans text-[16px] font-semibold leading-[1.35] text-[#F7F2F2]  transition-colors  sm:text-[17px]"
                        }
                      >
                        {item.question}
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
                          {item.answer}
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
