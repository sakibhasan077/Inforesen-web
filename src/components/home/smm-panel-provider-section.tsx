import Image from "next/image";

interface CountryTimelineItem {
  id: string;
  side: "left" | "right";
  title: string;
  description: string;
}

const COUNTRY_TIMELINE_ITEMS: readonly CountryTimelineItem[] = [
  {
    id: "usa",
    side: "left",
    title: "Best SMM Panel in the USA",
    description:
      "YouTube dominates social media growth in the US market. Inforisen covers subscribers, watch time, views, and live stream services—everything American creators and brands need to grow and monetize faster.",
  },
  {
    id: "india",
    side: "right",
    title: "Best SMM Panel in India",
    description:
      "Indian users can deposit instantly using Visa, Mastercard, and all major international payment methods. Inforisen delivers SMM services across Instagram, Facebook, TikTok, and YouTube, tailored for India's fast-growing creator and business market.",
  },
  {
    id: "bangladesh",
    side: "left",
    title: "Best SMM Panel in Bangladesh",
    description:
      "bKash, Nagad, Rocket, and Upay all accepted. Bangladeshi resellers, creators, and businesses can instantly fund their accounts and place orders across all major platforms without payment friction.",
  },
  {
    id: "uk",
    side: "right",
    title: "Best SMM Panel in the UK",
    description:
      "Facebook remains the dominant platform for UK businesses and brands. Inforisen provides page likes, followers, post reactions, live stream views, and ad engagement built for UK-based sellers and marketers running active Facebook campaigns.",
  },
];

const COUNTRY_FLAGS = [
  {
    src: "/images/country-flag/country-us.webp",
    alt: "United States flag",
  },
  {
    src: "/images/country-flag/country-india.webp",
    alt: "India flag",
  },
  {
    src: "/images/country-flag/country-bangladesh.webp",
    alt: "Bangladesh flag",
  },
  {
    src: "/images/country-flag/country-uk.webp",
    alt: "United Kingdom flag",
  },
] as const;

function CountryCard({ item }: { item: CountryTimelineItem }) {
  const isLeftOnDesktop = item.side === "left";

  return (
    <div className="relative py-3 md:py-3.5">
      {/* Left-opening glowing orange bracket ([): used on mobile for all cards, and desktop right-column cards */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 left-0 w-[62%] rounded-l-2xl border-[1.5px] border-r-0 border-brand/70 shadow-[0_0_16px_rgba(254,113,31,0.18)] dark:border-[#e66f28]/75 ${
          isLeftOnDesktop ? "md:hidden" : ""
        }`}
        style={{
          maskImage: "linear-gradient(to right, black 52%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, black 52%, transparent 100%)",
        }}
      />

      {/* Right-opening glowing orange bracket (]): used on desktop left-column cards */}
      {isLeftOnDesktop ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-[62%] rounded-r-2xl border-[1.5px] border-l-0 border-brand/70 shadow-[0_0_16px_rgba(254,113,31,0.18)] dark:border-[#e66f28]/75 md:block"
          style={{
            maskImage: "linear-gradient(to left, black 52%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to left, black 52%, transparent 100%)",
          }}
        />
      ) : null}

      {/* Card surface */}
      <article
        className={`relative rounded-xl border border-brand/25 bg-surface-raised/90 px-6 py-5 shadow-[0_14px_34px_-18px_rgba(0,0,0,0.45)] backdrop-blur-sm dark:border-[#7c4120]/55 dark:bg-[#13100e]/92 dark:shadow-[0_18px_40px_-20px_rgba(0,0,0,0.85)] sm:px-7 sm:py-6 ${
          isLeftOnDesktop ? "ml-3 md:ml-0 md:mr-3.5" : "ml-3 md:ml-3.5"
        }`}
      >
        <h3 className="font-heading text-[0.98rem] font-semibold leading-snug text-brand sm:text-[1.06rem]">
          {item.title}
        </h3>
        <p className="mt-2.5 text-[0.76rem] leading-[1.65] text-text-muted sm:text-[0.8rem]">
          {item.description}
        </p>
      </article>
    </div>
  );
}

export function SmmPanelProviderSection() {
  return (
    <section
      aria-labelledby="smm-panel-provider-heading"
      className="relative overflow-hidden bg-background py-16 sm:py-20 lg:py-24"
    >
      {/* Subtle vertical corner glows matching reference */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -left-24 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,rgba(254,113,31,0.18)_0%,rgba(140,56,12,0.08)_44%,transparent_72%)] blur-2xl dark:bg-[radial-gradient(circle,rgba(254,113,31,0.22)_0%,rgba(120,48,12,0.12)_44%,transparent_74%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 h-[32rem] w-[32rem] rounded-full bg-[radial-gradient(circle,rgba(254,113,31,0.16)_0%,rgba(140,56,12,0.08)_46%,transparent_74%)] blur-2xl dark:bg-[radial-gradient(circle,rgba(254,113,31,0.22)_0%,rgba(120,48,12,0.12)_46%,transparent_76%)]"
      />

      <div className="relative z-10 mx-auto max-w-[var(--layout-content-width)] px-[var(--layout-page-gutter)]">
        {/* Section Header */}
        <div className="mx-auto flex max-w-[50rem] flex-col items-center text-center">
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
            SMM Panel Provider
          </span>

          <h2
            className="mt-4 font-heading text-[clamp(1.5rem,2.5vw,2rem)] font-bold leading-[1.22] text-foreground"
            id="smm-panel-provider-heading"
          >
            Best SMM Panel Provider{" "}
            <span className="text-brand">By Countries</span>
          </h2>

          <p className="mt-3 max-w-[38rem] text-[0.8rem] leading-[1.6] text-text-muted sm:text-[0.85rem]">
            The best SMM panel provider by country varies based on specific
            needs and preferences,
            <br className="hidden sm:inline" /> but several stand out in key
            regions
          </p>
        </div>

        {/* Central Timeline — Four Alternating Country Cards */}
        <div className="relative mx-auto mt-12 max-w-[66rem] sm:mt-14">
          <div className="flex flex-col">
            {COUNTRY_TIMELINE_ITEMS.map((item, index) => {
              const isLeft = item.side === "left";
              const isFirst = index === 0;
              const isLast = index === COUNTRY_TIMELINE_ITEMS.length - 1;

              return (
                <div
                  key={item.id}
                  className={`relative grid grid-cols-[1.25rem_1fr] items-center gap-3 py-3 md:grid-cols-[1fr_5rem_1fr] md:gap-0 md:py-0 ${
                    index > 0 ? "md:-mt-16 lg:-mt-20" : ""
                  }`}
                >
                  {/* Mobile timeline node + exact center-to-center vertical spine + horizontal dotted connector */}
                  <div className="relative flex items-center justify-start self-stretch md:hidden">
                    {!isFirst ? (
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute top-0 bottom-1/2 left-[0.4375rem] w-px -translate-x-1/2 bg-brand/75"
                      />
                    ) : null}
                    {!isLast ? (
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute top-1/2 bottom-0 left-[0.4375rem] w-px -translate-x-1/2 bg-brand/75"
                      />
                    ) : null}
                    <span
                      aria-hidden="true"
                      className="relative z-10 h-3.5 w-3.5 shrink-0 rounded-full bg-brand shadow-[0_0_12px_rgba(254,113,31,0.8)]"
                    />
                    <span
                      aria-hidden="true"
                      className="h-px flex-1 border-t border-dashed border-brand/65"
                    />
                  </div>

                  {/* Desktop Left Column */}
                  <div className="hidden md:block">
                    {isLeft ? <CountryCard item={item} /> : null}
                  </div>

                  {/* Desktop Center Node + exact center-to-center vertical spine + Horizontal Connector */}
                  <div className="relative hidden items-center justify-center self-stretch md:flex">
                    {!isFirst ? (
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute top-0 bottom-1/2 left-1/2 w-px -translate-x-1/2 bg-brand/75"
                      />
                    ) : null}
                    {!isLast ? (
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute top-1/2 bottom-0 left-1/2 w-px -translate-x-1/2 bg-brand/75"
                      />
                    ) : null}
                    {isLeft ? (
                      <span
                        aria-hidden="true"
                        className="absolute right-1/2 left-0 top-1/2 h-px -translate-y-1/2 border-t border-dashed border-brand/65"
                      />
                    ) : (
                      <span
                        aria-hidden="true"
                        className="absolute left-1/2 right-0 top-1/2 h-px -translate-y-1/2 border-t border-dashed border-brand/65"
                      />
                    )}
                    <span
                      aria-hidden="true"
                      className="relative z-10 h-3.5 w-3.5 rounded-full bg-brand shadow-[0_0_14px_rgba(254,113,31,0.85)] ring-4 ring-brand/15"
                    />
                  </div>

                  {/* Desktop Right Column (or Mobile Card Slot) */}
                  <div className="min-w-0">
                    <div className="md:hidden">
                      <CountryCard item={item} />
                    </div>
                    {!isLeft ? (
                      <div className="hidden md:block">
                        <CountryCard item={item} />
                      </div>
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Summary Box */}
        <div className="mx-auto mt-12 max-w-[44rem] rounded-xl border border-brand/20 bg-surface-raised/90 px-6 py-6 text-center shadow-[0_14px_34px_-20px_rgba(0,0,0,0.45)] backdrop-blur-sm dark:bg-[#171310]/90 dark:shadow-[0_18px_40px_-22px_rgba(0,0,0,0.8)] sm:mt-14 sm:px-9 sm:py-7">
          <p className="text-[0.76rem] leading-[1.7] text-text-muted sm:text-[0.82rem]">
            These providers excel in their respective countries by offering
            tailored solutions, understanding local dynamics, and delivering
            results that meet the unique needs of businesses and individuals in
            the{" "}
            <span className="font-medium text-brand">
              UK, USA, India, and Bangladesh.
            </span>
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-3 sm:gap-3.5">
            {COUNTRY_FLAGS.map((flag) => (
              <div
                key={flag.alt}
                className="relative h-[2.35rem] w-[3.85rem] overflow-hidden rounded-[3px] border border-foreground/10 shadow-sm sm:h-[2.6rem] sm:w-[4.25rem]"
              >
                <Image
                  alt={flag.alt}
                  className="object-cover"
                  fill
                  sizes="68px"
                  src={flag.src}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
