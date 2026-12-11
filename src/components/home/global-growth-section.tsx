import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Pulse, Reveal } from "@/components/home/motion-effects";

const sparkles = [
  "left-[3%] top-[10%] size-2 lg:left-[52%] lg:top-[8%] lg:size-2.5",
  "right-[2%] top-[9%] size-2 lg:right-[16%] lg:top-[22%] lg:size-2.5",
  "left-[1%] top-[56%] size-2 lg:left-[6%] lg:top-[51%] lg:size-3",
  "right-[3%] top-[42%] size-2 lg:right-[5%] lg:top-[30%] lg:size-3",
  "left-[20%] bottom-[5%] size-5 lg:left-[20%] lg:bottom-[9%] lg:size-12",
  "right-[18%] bottom-[3%] size-3 lg:left-[60%] lg:bottom-[31%] lg:size-4",
];

export function GlobalGrowthSection() {
  return (
    <section
      aria-labelledby="global-growth-title"
      className="relative isolate overflow-hidden bg-background py-16 text-foreground sm:py-20 lg:py-24"
      id="global-growth"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        {sparkles.map((className) => (
          <Pulse className={`pointer-events-none absolute ${className}`} key={className}>
            <Image
              alt=""
              aria-hidden="true"
              className="h-full w-full opacity-60 dark:opacity-40"
              height={56}
              src="/images/streamline_star-2-solid.png"
              width={56}
            />
          </Pulse>
        ))}
      </div>

      <Reveal className="home-container relative z-10 grid items-start gap-9 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-20">
        <div className="max-w-[40rem]">
          <span className="inline-flex rounded-md border border-brand/40 bg-surface-raised px-3 py-1.5 text-[0.7rem] font-semibold tracking-[0.14em] text-brand-warm sm:text-xs">
            Global Leader in SMM
          </span>
          <h2
            className="mt-4 font-heading text-[clamp(1.75rem,2vw,2.25rem)] font-semibold leading-tight text-brand-warm"
            id="global-growth-title"
          >
            #1 Global Growth Platform
          </h2>
          <p className="mt-4 max-w-[35.5rem] font-heading text-[clamp(1.5rem,1.8vw,2rem)] leading-[1.5] text-foreground">
            Join us today, and let&apos;s take your social media expertise to
            the next level!
          </p>
        </div>

        <div className="max-w-[33rem] lg:pt-8">
          <p className="text-base leading-[1.6] text-foreground/90">
            We started as a wholesale SMM panel built for resellers. We grew
            into a platform trusted by creators, agencies, and brands across
            20+ countries, with one dashboard, fast delivery, and pricing that
            actually leaves room for profit.
          </p>
          <Link className="home-primary-link mt-6" href="#contact">
            Get In Touch
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
