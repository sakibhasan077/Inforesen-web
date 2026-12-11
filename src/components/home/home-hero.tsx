import Image from "next/image";
import Link from "next/link";
import { LockKeyhole } from "lucide-react";
import { Float, Pulse, Reveal } from "@/components/home/motion-effects";

export function HomeHero() {
  return (
    <section
      aria-labelledby="home-hero-title"
      className="home-hero-surface relative isolate overflow-hidden"
    >
      <Pulse
        className="pointer-events-none absolute inset-0 overflow-hidden"
        minOpacity={0.96}
      >
        <Image
          src="/images/hero-bg-light.webp"
          alt=""
          width={1416}
          height={704}
          preload
          fetchPriority="high"
          sizes="(max-width: 639px) 170vw, (max-width: 1023px) 130vw, 100vw"
          className="absolute left-1/2 top-0 h-auto w-[170vw] max-w-[120rem] -translate-x-1/2 dark:hidden sm:w-[130vw] lg:w-full"
        />
        <Image
          src="/images/hero-bg.png"
          alt=""
          width={3840}
          height={1912}
          loading="eager"
          sizes="(max-width: 639px) 170vw, (max-width: 1023px) 130vw, 100vw"
          className="absolute left-1/2 top-0 hidden h-auto w-[170vw] max-w-[120rem] -translate-x-1/2 dark:block sm:w-[130vw] lg:w-full"
        />
      </Pulse>

      <div className="home-container relative z-10 grid items-center gap-8 py-14 sm:py-16 md:min-h-[calc(100svh-4.75rem)] md:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] md:gap-4 md:py-8 lg:min-h-[calc(100svh-5.5rem)] xl:min-h-[calc(100svh-5.5rem)] xl:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] xl:gap-2">
        <Reveal className="relative z-10 max-w-[36rem]">
          <span className="inline-flex rounded-md border border-brand/40 bg-surface-raised px-3 py-1.5 text-[0.7rem] font-semibold tracking-[0.14em] text-brand-warm sm:text-xs">
            WORLD&apos;S #1 SMM PANEL
          </span>
          <h1
            className="mt-5 text-[clamp(2rem,3.7vw,3rem)] font-extrabold leading-[1.1] tracking-tight text-foreground"
            id="home-hero-title"
          >
            World&apos;s Best and
            <span className="block text-brand-warm">Cheapest SMM Panel</span>
            <span className="block">Services Provider</span>
          </h1>
          <p className="mt-6 max-w-[34rem] text-base leading-7 text-foreground/90 sm:text-lg sm:leading-8">
            4,562+ services across 12 platforms. 2.4M+ orders delivered.
            Starting at $0.01/1K. Orders begin in 1 minute.
          </p>
          <p className="mt-2 text-sm font-medium leading-6 text-text-muted sm:text-base">
            Special Offer: Deposit $100 and get a 5% Bonus instantly.
          </p>
          <div className="mt-7 flex flex-wrap gap-3 sm:gap-4">
            <Link className="home-primary-link" href="#contact">
              <LockKeyhole aria-hidden="true" className="size-4" />
              Sign In
            </Link>
            <Link className="home-outline-link" href="#contact">
              Create An Account
            </Link>
          </div>
        </Reveal>

        <Float className="relative mx-auto aspect-[730/754] w-full max-w-[46rem] xl:-mr-4">
          <Image
            src="/images/hero-image-light.png"
            alt="Social media growth dashboard with a creator, analytics, and platform icons"
            fill
            loading="eager"
            sizes="(max-width: 1279px) calc(124vw - 3.1rem), (max-width: 1535px) 59.5vw, 57rem"
            className="scale-[1.23] object-contain dark:hidden"
          />
          <Image
            src="/images/Hero-Image.png"
            alt="Social media growth dashboard with a creator, analytics, and platform icons"
            fill
            loading="eager"
            sizes="(max-width: 1279px) calc(100vw - 2.5rem), (max-width: 1535px) 48vw, 46rem"
            className="hidden object-contain dark:block"
          />
        </Float>
      </div>
    </section>
  );
}
