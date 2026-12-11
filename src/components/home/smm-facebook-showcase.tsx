import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/home/motion-effects";

export function SmmFacebookShowcase() {
  return (
    <section
      aria-labelledby="facebook-showcase-heading"
      className="bg-surface px-gutter pb-16"
    >
      <div className="home-container">
        <Reveal className="home-pattern-card mx-auto grid w-full max-w-[76rem] items-center gap-6 overflow-hidden rounded-2xl border border-brand/35 p-4 sm:p-6 lg:min-h-[27rem] lg:grid-cols-2 lg:gap-0 lg:px-3 lg:py-0">
          <div className="flex justify-center lg:items-center">
            <Image
              alt="A creator with a Facebook symbol, target, and rocket"
              className="h-auto w-full max-w-[31.25rem] object-contain"
              height={488}
              unoptimized
              sizes="(min-width: 1280px) 31.25rem, (min-width: 1024px) 50vw, calc(100vw - 3rem)"
              src="/images/best-smm-panel-for-facebook.png"
              width={580}
            />
          </div>

          <div className="flex flex-col items-start py-2 lg:py-4">
            <h2
              className="font-sans text-xl font-semibold leading-tight text-brand-warm sm:text-[1.375rem]"
              id="facebook-showcase-heading"
            >
              Best SMM Panel for Facebook
            </h2>
            <p className="mt-3 max-w-[32rem] text-sm leading-[1.55] text-foreground/90">
              Use our Facebook SMM panel customized advertising and engagement
              methods to extend your reach and drive meaningful conversations
              on Facebook. It&apos;s essential to choose a reputable and
              trustworthy provider that prioritizes security and adheres to
              best practices to ensure the safety of your accounts.
            </p>
            <Link
              className="home-primary-link mt-6 h-[3.125rem] min-h-0 gap-2 px-5 py-0 text-sm"
              href="#contact"
            >
              Our Facebook Service
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-12 flex justify-center">
          <Link
            className="home-primary-link h-[3.125rem] min-h-0 w-full max-w-[16.25rem] justify-center gap-2 px-5 py-0 text-sm"
            href="#services"
          >
            View More Services &amp; Prices
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
        </div>

        <div
          aria-hidden="true"
          className="home-glow-divider mx-auto mt-16 w-full max-w-[76rem]"
        />
      </div>
    </section>
  );
}
