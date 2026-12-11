import Image from "next/image";
import Link from "next/link";
import { LockKeyhole } from "lucide-react";
import { Float, Reveal } from "@/components/home/motion-effects";

export function StoryBehindSection() {
  return (
    <section
      aria-labelledby="story-behind-title"
      className="relative isolate overflow-hidden bg-background py-16 text-foreground sm:py-20 lg:py-24"
    >
      {/* Background image (benifit-bg.png) adapted for dark and light themes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <Image
          alt=""
          className="h-full w-full object-cover object-center opacity-[0.1] invert mix-blend-multiply dark:opacity-95 dark:invert-0 dark:mix-blend-normal"
          fill
          sizes="100vw"
          src="/images/benifit-bg.png"
        />
      </div>

      <div className="home-container relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-10 xl:gap-14">
          {/* Left Column: Story Content */}
          <Reveal className="flex flex-col items-start text-left">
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
              SMM Panel Services Provider
            </span>

            {/* Heading */}
            <h2
              className="mt-4 font-heading text-[clamp(1.5rem,2.3vw,1.875rem)] font-bold leading-tight text-foreground"
              id="story-behind-title"
            >
              The Story Behind <span className="text-brand">Inforisen</span>
            </h2>

            {/* Three Story Paragraphs */}
            <div className="mt-5 max-w-[35rem] space-y-4 font-sans text-[13.5px] font-medium leading-[1.7] text-text-muted sm:text-[14px]">
              <p>
                Inforisen started in 2020 after our founder experienced
                overpriced panels, frequent scams, slow delivery, and poor
                refunds firsthand. So we built what the market was missing.
              </p>
              <p>
                Today, a team of 18+ runs the platform 24/7, delivering 2.4M+
                orders across 20+ countries, including the USA, UK, India,
                Thailand, Philippines, and Nigeria. We never ask for your
                password or bank details. Our Trade License is publicly listed,
                and every transaction runs through verified payment gateways.
              </p>
              <p>
                We exist because resellers, creators, and businesses deserve an
                SMM panel they can actually trust.
              </p>
            </div>

            {/* CTA Button */}
            <div className="mt-8">
              <Link
                className="home-primary-link min-h-0 gap-2.5 px-7 py-3 font-sans text-[15px] font-semibold leading-[150%]"
                href="#contact"
              >
                <LockKeyhole aria-hidden="true" className="size-4" />
                Sign Up for Free
              </Link>
            </div>
          </Reveal>

          {/* Right Column: Bitcoin Illustration */}
          <Float className="relative mx-auto w-full max-w-[26rem] sm:max-w-[32rem] lg:max-w-[36rem] xl:max-w-[38rem]">
            <Image
              alt="Inforisen trusted SMM panel illustration with Bitcoin emblem and concentric orange rings"
              className="h-auto w-full object-contain"
              height={1160}
              sizes="(max-width: 639px) 90vw, (max-width: 1023px) 32rem, 38rem"
              src="/images/benifit.png"
              width={1278}
            />
          </Float>
        </div>
      </div>
    </section>
  );
}
