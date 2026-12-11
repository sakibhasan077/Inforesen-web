import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { AnimatedCounterValue } from "@/components/home/animated-counter-value";
import { StaggerGrid, StaggerItem } from "@/components/home/motion-effects";

const statistics = [
  {
    label: "Total Active Users",
    value: 13485,
    icon: "/images/counter-user.png",
    iconWidth: 62,
    glow: "right",
  },
  {
    label: "Total Services",
    value: 4298,
    icon: "/images/counter-technical-support.png",
    iconWidth: 50,
    glow: "left",
  },
  {
    label: "Total Users",
    value: 13590,
    icon: "/images/counter-user-2.png",
    iconWidth: 50,
    glow: "right",
  },
  {
    label: "Total Orders",
    value: 1390199,
    icon: "/images/counter-clipboard.png",
    iconWidth: 50,
    glow: "left",
  },
  {
    label: "Total Completed Orders",
    value: 1109869,
    icon: "/images/counter-package.png",
    iconWidth: 50,
    glow: "left",
  },
  {
    label: "Total Ticket",
    value: 10561,
    icon: "/images/counter-ticket.png",
    iconWidth: 50,
    glow: "right",
  },
] as const;

export function CounterStatisticsSection() {
  return (
    <section
      aria-label="Counter statistics"
      className="relative isolate overflow-hidden bg-background pb-40 pt-16"
      id="counter-statistics"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <Image
          alt=""
          className="absolute left-1/2 top-1/2 h-auto w-full max-w-none -translate-x-1/2 -translate-y-1/2 opacity-25 dark:opacity-70"
          height={782}
          sizes="100vw"
          src="/images/counter-shadow.png"
          width={1920}
        />
      </div>

      <div className="home-container relative z-10">
        <StaggerGrid className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4 xl:gap-6">
          {statistics.map((statistic, index) => (
            <StaggerItem
              className={
                index === 4
                  ? "xl:col-start-2"
                  : index === 5
                    ? "xl:col-start-3"
                    : undefined
              }
              key={statistic.label}
            ><article
              className={`counter-stat-card counter-stat-card--glow-${statistic.glow} flex min-h-48 flex-col items-center justify-center rounded-lg px-4 py-6 text-center`}
            >
              <Image
                alt=""
                aria-hidden="true"
                className="h-12 w-auto object-contain"
                height={50}
                unoptimized
                src={statistic.icon}
                width={statistic.iconWidth}
              />
              <h3 className="mt-3 text-sm font-medium text-foreground/85">
                {statistic.label}
              </h3>
              <p className="mt-1 font-sans text-2xl font-bold text-brand-warm md:text-[1.625rem]">
                <AnimatedCounterValue value={statistic.value} />
              </p>
            </article></StaggerItem>
          ))}
        </StaggerGrid>

        <div className="mt-14 flex justify-center">
          <Link
            className="home-primary-link w-full max-w-[17.5rem] justify-center"
            href="#services"
          >
            Starting Prices
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
