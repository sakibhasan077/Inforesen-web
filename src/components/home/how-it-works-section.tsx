"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { StaggerGrid, StaggerItem } from "@/components/home/motion-effects";

const steps = [
  {
    numeral: "I",
    title: "Sign Up",
    description:
      "Create your account in seconds and get instant access to our full SMM panel dashboard.",
    button: { label: "Sign Up Now", variant: "primary" as const },
  },
  {
    numeral: "II",
    title: "Add Funds",
    description:
      "Deposit securely via PayPal, crypto, or bank transfer. Your balance updates instantly.",
    button: { label: "Check Payment Methods", variant: "outline" as const },
  },
  {
    numeral: "III",
    title: "Browse Our Services",
    description:
      "Explore 4,500+ services across 12+ platforms with real-time pricing and delivery stats.",
    button: { label: "Check Our Service", variant: "outline" as const },
  },
  {
    numeral: "IV",
    title: "Place Your Order",
    description:
      "Select your service, enter your details, and submit. Orders begin processing within minutes.",
    button: { label: "Sign Up Now", variant: "outline" as const },
  },
  {
    numeral: "V",
    title: "Get Result",
    description:
      "Watch your engagement grow. Track real-time progress from your dashboard.",
    button: { label: "Sign Up Now", variant: "outline" as const },
  },
];

export function HowItWorksSection() {
  return (
    <section
      aria-labelledby="how-it-works-title"
      className="relative isolate overflow-hidden bg-background py-16 text-foreground sm:py-20 lg:py-24"
    >
      {/* World Map Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <Image
          alt=""
          className="h-full w-full object-cover opacity-[0.04] dark:opacity-[0.07]"
          height={600}
          src="/images/World-Map.png"
          style={{ objectPosition: "center 40%" }}
          width={1920}
        />
      </div>

      <div className="home-container">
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

          {/* Eyebrow */}
          <span className="rounded-md border border-brand/35 bg-surface-raised px-3 py-1 font-mono text-[0.7rem] font-medium tracking-[0.12em] text-brand">
            How Does SMM Panel Work?
          </span>

          {/* Heading */}
          <h2
            className="mt-4 max-w-4xl font-heading text-[clamp(1.35rem,1.7vw,1.65rem)] font-medium leading-[1.35] text-foreground"
            id="how-it-works-title"
          >
            Want To Start Placing Orders On Our Panel?
            <br />
            <span className="text-brand">Follow These Easy Steps.</span>
          </h2>
        </div>

        {/* Card Grid — staggered two-column layout */}
        <StaggerGrid className="mt-12 grid gap-6 sm:grid-cols-2">
          {steps.map((step) => (
            <StaggerItem key={step.numeral}>
            <div
              className="home-pattern-card relative rounded-2xl border border-brand/35 p-6"
            >
              {/* Roman Numeral Badge */}
                            <div className="absolute -left-3.5 top-5 flex size-10 items-center justify-center rounded-lg border border-brand/60 bg-background text-base font-bold text-brand shadow-sm" style={{ fontFamily: "'Times New Roman', serif" }}>
                {step.numeral}
              </div>

              <div className="ml-7">
                              <h3 className="font-sans text-[24px] font-semibold leading-[150%] text-foreground">
                  {step.title}
                </h3>
                              <p className="mt-2 font-sans text-[14px] font-medium leading-[150%] text-text-muted">
                  {step.description}
                </p>
                <div className="mt-4">
                  {step.button.variant === "primary" ? (
                    <Link
                                    className="home-primary-link min-h-0 gap-2 px-5 py-2.5 font-sans text-[16px] font-semibold leading-[150%]"
                      href="#"
                    >
                      {step.button.label}
                    </Link>
                  ) : (
                    <Link
                                    className="home-outline-link min-h-0 gap-2 px-5 py-2.5 font-sans text-[16px] font-semibold leading-[150%]"
                      href="#"
                    >
                      {step.button.label}
                    </Link>
                  )}
                </div>
              </div>
            </div>
            </StaggerItem>
          ))}
        </StaggerGrid>

        {/* Bottom CTA */}
        <div className="mt-12 flex justify-center">
          <Link
                    className="home-primary-link min-h-0 gap-2.5 px-8 py-3 font-sans text-[16px] font-semibold leading-[150%]"
            href="#"
          >
            Get Started
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
