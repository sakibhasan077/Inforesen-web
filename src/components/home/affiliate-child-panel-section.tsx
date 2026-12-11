import Image from "next/image";
import Link from "next/link";
import { LockKeyhole } from "lucide-react";
import { Float, Reveal } from "@/components/home/motion-effects";

export function AffiliateChildPanelSection() {
  return (
    <section
      aria-labelledby="affiliate-child-panel-title"
      className="relative isolate overflow-hidden bg-background py-16 text-foreground sm:py-20 lg:py-24"
    >
      {/* Background image (Affiliate-bg.png) adapted for dark and light themes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <Image
          alt=""
          className="h-full w-full object-cover object-center opacity-[0.1] invert mix-blend-multiply dark:opacity-95 dark:invert-0 dark:mix-blend-normal"
          fill
          sizes="100vw"
          src="/images/Affiliate-bg.png"
        />
      </div>

      <div className="home-container relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-10 xl:gap-14">
          {/* Left Column: Affiliate & Child Panel Content */}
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
              Affiliate &amp; Child Panel
            </span>

            {/* Heading */}
            <h2
              className="mt-4 max-w-[38rem] font-heading text-[clamp(1.5rem,2.3vw,1.875rem)] font-bold leading-tight text-foreground"
              id="affiliate-child-panel-title"
            >
              Want To Earn Money With{" "}
              <span className="text-brand">Affiliate &amp; Child Panel In
              Bangladesh?</span> 
            </h2>

            {/* Description */}
            <div className="mt-5 max-w-[35rem] space-y-4 font-sans text-[13.5px] font-medium leading-[1.7] text-text-muted sm:text-[14px]">
              <p>
                If you&apos;re interested in partnering with us and starting to
                earn through our Affiliate or Child Panel program, this is the
                perfect opportunity for you. We provide high profit margins, a
                private child panel setup, and a super easy earning system —
                even if you have no technical skills.
              </p>
              <p>Contact Us Now &amp; Start Earning Instantly (Limited Offer).</p>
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

          {/* Right Column: Affiliate & Child Panel Illustration */}
          <Float className="relative mx-auto w-full max-w-[22rem] sm:max-w-[26rem] lg:max-w-[31rem] xl:max-w-[33rem]">
            <Image
              alt="Affiliate and Child Panel partner illustration showing referral network and control panel"
              className="h-auto w-full object-contain"
              height={586}
              sizes="(max-width: 639px) 88vw, (max-width: 1023px) 26rem, 33rem"
              src="/images/Affiliate-image.png"
              width={557}
            />
          </Float>
        </div>
      </div>
    </section>
  );
}
