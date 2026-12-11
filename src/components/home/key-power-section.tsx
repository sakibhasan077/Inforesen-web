import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { StaggerGrid, StaggerItem } from "@/components/home/motion-effects";

interface KeyPowerCard {
  id: string;
  title: string;
  description: string;
  icon: string;
  alt: string;
  gradientClass: string;
}

const keyPowerCards: KeyPowerCard[] = [
  {
    id: "high-quality-engagements",
    title: "High-Quality Engagements",
    description:
      "Every service on our panel delivers real-looking engagement backed by both real accounts and bot-based sources, whichever fits your goal. Drop rates stay below 5% across most services, meaning the numbers you order hold after delivery. Whether you need volume at speed or quality that lasts, both options are available on the same panel.",
    icon: "/images/key-power-icons/high-quality-engagements.png",
    alt: "High-Quality Engagements icon",
    // Near-black top-left -> warm brown-orange bottom-right
    gradientClass:
      "bg-[linear-gradient(145deg,#ffffff_15%,#fff1e4_100%)] dark:bg-[linear-gradient(145deg,rgb(8_6_5/0.92)_18%,rgb(58_30_14/0.78)_100%)]",
  },
  {
    id: "wide-range-of-services",
    title: "Wide Range of Services",
    description:
      "From Instagram and TikTok to LinkedIn, Spotify, Discord, Threads, and even website traffic, our SMM panel covers every major platform in one place. No need to juggle multiple providers for different campaigns.",
    icon: "/images/key-power-icons/wide-range-of-services.png",
    alt: "Wide Range of Services icon",
    // Warm brown-orange top -> near-black bottom
    gradientClass:
      "bg-[linear-gradient(180deg,#fff0e2_0%,#ffffff_82%)] dark:bg-[linear-gradient(180deg,rgb(64_34_16/0.78)_0%,rgb(8_6_5/0.94)_80%)]",
  },
  {
    id: "user-friendly-dashboard",
    title: "User-Friendly Dashboard",
    description:
      "Everything runs from one dashboard: add funds, place orders, track deliveries, check refunds, raise support tickets, and stay updated on announcements, all from desktop or mobile. No complicated navigation, no switching between pages. First-time users find their way around without any guidance.",
    icon: "/images/key-power-icons/Group.png",
    alt: "User-Friendly Dashboard icon",
    // Near-black top-right -> warm brown-orange bottom-left
    gradientClass:
      "bg-[linear-gradient(215deg,#ffffff_15%,#fff1e4_100%)] dark:bg-[linear-gradient(215deg,rgb(8_6_5/0.92)_22%,rgb(62_32_15/0.8)_100%)]",
  },
  {
    id: "cost-effective-smm-services",
    title: "Cost-Effective SMM Services (From $0.01)",
    description:
      "You do not need a big budget to grow on social media. Every service on our panel starts at just $0.01, with a minimum order of 100 units, so you can test any service without overspending. Regular buyers get exclusive discounts, and bulk orders run at wholesale rates, meaning the more you order, the more you save.",
    icon: "/images/key-power-icons/cost-effective-smm-services-from-0.png",
    alt: "Cost-Effective SMM Services icon",
    // Near-black top-left -> warm brown-orange bottom-right
    gradientClass:
      "bg-[linear-gradient(135deg,#ffffff_18%,#ffefe0_100%)] dark:bg-[linear-gradient(135deg,rgb(8_6_5/0.92)_20%,rgb(66_34_16/0.8)_100%)]",
  },
  {
    id: "payment-systems",
    title: "10+ methods Payment Systems",
    description:
      "Pay your way with Visa, Mastercard, American Express, UnionPay, bKash, Nagad, Rocket, CellFin, MTB, Upay, MCash, and more. Whether you are paying from Bangladesh or anywhere internationally, a familiar option is always available. Every deposit is instant and fee-free, verified through Pay Station and EPS gateways.",
    icon: "/images/key-power-icons/3d-rendering-smartphone-with-hand-3d-pastel-smaprtphone-with-ornaments-business-finance-icon 1.png",
    alt: "Payment Systems icon",
    // Warm brown-orange top -> near-black bottom
    gradientClass:
      "bg-[linear-gradient(180deg,#ffefe0_0%,#ffffff_85%)] dark:bg-[linear-gradient(180deg,rgb(68_35_17/0.76)_0%,rgb(8_6_5/0.95)_82%)]",
  },
  {
    id: "orders-start-in-1-minute",
    title: "Orders start in 1 minute",
    description:
      "Most orders start within 1 minute of placement. Every service page lists its own delivery speed upfront, so you always know what to expect before ordering. No queuing, no waiting around for updates; just place your order and watch it run live from your dashboard.",
    icon: "/images/key-power-icons/push-power-round-button-start-off-button-3d-vector-icon-cartoon-minimal-style 1.png",
    alt: "Orders start in 1 minute icon",
    // Near-black top-right -> warm brown-orange bottom-left
    gradientClass:
      "bg-[linear-gradient(225deg,#ffffff_18%,#ffefe0_100%)] dark:bg-[linear-gradient(225deg,rgb(8_6_5/0.92)_22%,rgb(64_33_16/0.8)_100%)]",
  },
  {
    id: "avg-response-under-5-minutes",
    title: "Avg response under 5 minutes (24/7 Support)",
    description:
      "Our support team is available around the clock across Telegram and Facebook. Reach us on Telegram, and most responses come back instantly; maximum wait time is 5 minutes. Whether you are troubleshooting an order at midnight or managing a campaign over the weekend, someone is always ready. Support is available in English, Bangla, Hindi, and Urdu.",
    icon: "/images/key-power-icons/telephone-icon-3d-rendering-with-clipping-path 1.png",
    alt: "24/7 Support icon",
    // Near-black top-left -> warm brown-orange bottom-right
    gradientClass:
      "bg-[linear-gradient(140deg,#ffffff_15%,#fff1e4_100%)] dark:bg-[linear-gradient(140deg,rgb(8_6_5/0.92)_20%,rgb(58_30_14/0.78)_100%)]",
  },
  {
    id: "refund-opportunity",
    title: "Refund Opportunity",
    description:
      "Every order on our panel is covered. If your order fails, delivers partially, or runs into a payment issue, you are eligible for a refund, no exceptions. Submit your request directly from the dashboard or contact our support team, and the amount gets credited to your panel balance within 12 hours. Every service qualifies, no fine print.",
    icon: "/images/key-power-icons/3d-money-coin-transfer-with-concept-bundles-cash-coins-exchange-cashless-society-concept-3d-money-exchange-icon-isolated-white-background-3d-rendering-illustration-clipping-path 1.png",
    alt: "Refund Opportunity icon",
    // Warm brown-orange top-left -> near-black bottom-right
    gradientClass:
      "bg-[linear-gradient(160deg,#fff0e2_0%,#ffffff_82%)] dark:bg-[linear-gradient(160deg,rgb(62_32_15/0.78)_0%,rgb(8_6_5/0.94)_78%)]",
  },
  {
    id: "country-specific-services",
    title: "Country-Specific Services",
    description:
      "Not all engagement is equal. Our panel offers country-specific services across 25+ countries, including the USA, UK, India, Brazil, the Arab, and more. So, your followers, likes, and views come from the audience that actually matters to your campaign.",
    icon: "/images/key-power-icons/3d-rendering-global-shipping 1.png",
    alt: "Country-Specific Services icon",
    // Near-black top -> warm brown-orange bottom
    gradientClass:
      "bg-[linear-gradient(180deg,#ffffff_18%,#fff0e2_100%)] dark:bg-[linear-gradient(180deg,rgb(8_6_5/0.92)_20%,rgb(60_31_15/0.78)_100%)]",
  },
];

export function KeyPowerSection() {
  return (
    <section
      aria-labelledby="key-power-title"
      className="relative isolate overflow-hidden bg-background py-16 text-foreground sm:py-20 lg:py-24"
    >
      {/* Background lighting (key-power-bg.png) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <Image
          alt=""
          className="h-full w-full object-cover object-center opacity-50 dark:opacity-100"
          fill
          sizes="100vw"
          src="/images/key-power-bg.png"
        />
      </div>

      <div className="home-container relative z-10">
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

          {/* Eyebrow Badge */}
          <span className="rounded-md border border-brand/35 bg-surface-raised px-3 py-1 font-mono text-[0.7rem] font-medium tracking-[0.12em] text-brand">
            The Key Power
          </span>

          {/* Heading */}
          <h2
            className="mt-4 max-w-4xl font-heading text-[clamp(1.45rem,2.2vw,1.75rem)] font-bold leading-tight text-foreground"
            id="key-power-title"
          >
            Advantages of Using{" "}
            <span className="text-brand">Our Top SMM Panels Services</span>
          </h2>

          {/* Two-line Subtitle */}
          <p className="mx-auto mt-3.5 max-w-[46rem] font-sans text-[13px] font-medium leading-[1.65] text-text-muted sm:text-[13.5px]">
            Every order you place on our premium SMM panel comes backed by
            quality delivery, competitive pricing, and
            <br className="hidden sm:inline" />{" "}
            support that keeps your campaigns running without interruption.
          </p>
        </div>

        {/* 3x3 Feature Grid */}
        <StaggerGrid className="mx-auto mt-12 grid max-w-[66rem] grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {keyPowerCards.map((card) => (
            <StaggerItem key={card.id}>
            <article
              className={`flex h-full flex-col rounded-xl border border-brand/25 p-6 shadow-[0_8px_24px_rgb(254_113_31/0.06)] transition-colors duration-200 hover:border-brand/60 dark:border-[#3c2416] dark:shadow-[0_12px_30px_rgb(0_0_0/0.45)] dark:hover:border-brand/55 sm:p-7 ${card.gradientClass}`}
            >
              {/* Square Icon Container */}
              <div className="mb-5 flex size-12 items-center justify-center rounded-lg border border-brand/30 bg-surface-raised shadow-[inset_0_1px_4px_rgb(254_113_31/0.1)] dark:border-[#492c1b] dark:bg-[#120d0a] dark:shadow-[inset_0_2px_6px_rgb(0_0_0/0.6)]">
                <Image
                  alt={card.alt}
                  className="size-7 object-contain"
                  height={28}
                  src={card.icon}
                  width={28}
                />
              </div>

              {/* Orange Feature Title */}
              <h3 className="font-sans text-[15.5px] font-semibold leading-snug text-brand">
                {card.title}
              </h3>

              {/* Supporting Description */}
              <p className="mt-2.5 font-sans text-[12.5px] leading-[1.65] text-text-muted dark:text-[#c7c2bd]">
                {card.description}
              </p>
            </article>
            </StaggerItem>
          ))}
        </StaggerGrid>

        {/* Bottom CTA */}
        <div className="mt-10 flex justify-center sm:mt-12">
          <Link
            className="home-primary-link min-h-0 gap-2 rounded-lg px-7 py-2.5 font-sans text-[14px] font-semibold leading-[150%]"
            href="#services"
          >
            Buy Now
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
