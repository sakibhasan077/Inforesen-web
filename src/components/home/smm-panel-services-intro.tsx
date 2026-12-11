import Image from "next/image";
import { Reveal } from "@/components/home/motion-effects";

export function SmmPanelServicesIntro() {
  return (
    <section
      aria-labelledby="smm-panel-services-title"
      className="bg-surface px-gutter py-14 text-center text-foreground sm:py-16 lg:py-20"
      id="services"
    >
      <Reveal className="home-container flex flex-col items-center">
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

        <span className="rounded-md border border-brand/35 bg-surface-raised px-3 py-1 font-mono text-[0.7rem] font-medium tracking-[0.12em] text-brand">
          SMM Panel Services
        </span>

        <h2
          className="mt-4 max-w-6xl font-heading text-[clamp(1.25rem,1.55vw,1.5rem)] font-medium leading-[1.35] text-foreground"
          id="smm-panel-services-title"
        >
          Our Affordable{" "}
          <span className="text-brand">SMM Panel Services</span> for Your Brand
          Success
        </h2>

        <p className="mt-3 max-w-4xl text-sm leading-[1.6] text-foreground/80">
          Our social media marketing panel services cover every major platform
          at prices starting at $0.01. Resellers, creators, and businesses use
          our panel to grow their follower base, increase engagement, and drive
          conversions without overspending on social media marketing.
        </p>
      </Reveal>
    </section>
  );
}
