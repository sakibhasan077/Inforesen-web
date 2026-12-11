import Image from "next/image";
import { Star } from "lucide-react";
import { StaggerGrid, StaggerItem } from "@/components/home/motion-effects";

interface RatingPlatform {
  id: string;
  name: string;
  logo: string;
  width: number;
  height: number;
  logoClassName: string;
  isTrustpilot?: boolean;
}

const ratingPlatforms: RatingPlatform[] = [
  {
    id: "google",
    name: "Google",
    logo: "/images/why-choose-images/google-1-1 1.png",
    width: 233,
    height: 80,
    logoClassName: "h-[42px] w-auto sm:h-[48px]",
  },
  {
    id: "trustpilot",
    name: "Trustpilot",
    logo: "/images/why-choose-images/trustpilot.png",
    width: 268,
    height: 62,
    logoClassName: "h-[36px] w-auto sm:h-[40px]",
    isTrustpilot: true,
  },
  {
    id: "facebook",
    name: "Facebook",
    logo: "/images/why-choose-images/facebook.png",
    width: 248,
    height: 48,
    logoClassName: "h-[28px] w-auto sm:h-[32px]",
  },
];

const stars = [0, 1, 2, 3, 4];

export function WhyChooseUsSection() {
  return (
    <section
      aria-labelledby="why-choose-us-title"
      className="relative isolate overflow-hidden bg-background py-16 text-foreground sm:py-20 lg:py-24"
    >
      {/* Background image with moody warm radial rays matching Figma */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <Image
          alt=""
          className="h-full w-full object-cover object-center opacity-[0.14] dark:opacity-[0.34]"
          fill
          sizes="100vw"
          src="/images/why-choose-images/why-choose-bg.png"
        />
        {/* Soft vignette to blend edges into surrounding sections */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_25%,var(--background)_88%)]" />
      </div>

      <div className="home-container relative z-10">
        {/* Centered Header */}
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
            Why Choose Us
          </span>

          {/* Heading */}
          <h2
            className="mt-4 font-heading text-[clamp(1.5rem,2.4vw,1.875rem)] font-bold leading-tight text-foreground"
            id="why-choose-us-title"
          >
            Why Users Choose Us?
          </h2>
        </div>

        {/* Three Equal Rating Cards */}
        <StaggerGrid className="mx-auto mt-11 grid max-w-[66rem] grid-cols-1 gap-5 sm:gap-6 md:grid-cols-3 lg:gap-7">
          {ratingPlatforms.map((platform) => (
            <StaggerItem key={platform.id}>
            <div
              className="relative isolate flex min-h-[176px] flex-col items-center justify-center overflow-hidden rounded-[14px] border border-brand/30 bg-white/80 px-6 py-9 shadow-[0_14px_36px_rgba(15,15,15,0.06)] backdrop-blur-[2px] sm:min-h-[192px] dark:border-[#F6813B]/35 dark:bg-[rgb(14_9_6/0.52)] dark:shadow-[0_18px_44px_rgba(0,0,0,0.45)]"
            >
              <Image
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover opacity-55 dark:opacity-70"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                src="/images/why-choose-images/why-choose-card-shadow-group.png"
              />
              <div className="relative z-10 flex h-[50px] items-center justify-center">
                <Image
                  alt={platform.name}
                  className={`${platform.logoClassName} object-contain ${
                    platform.isTrustpilot
                      ? "invert hue-rotate-180 dark:invert-0 dark:hue-rotate-0"
                      : ""
                  }`}
                  height={platform.height}
                  src={platform.logo}
                  width={platform.width}
                />
              </div>

              <div
                aria-label={`${platform.name} 5 out of 5 stars`}
                className="relative z-10 mt-4 flex items-center justify-center gap-1.5"
              >
                {stars.map((starIndex) => (
                  <Star
                    aria-hidden="true"
                    className="h-[22px] w-[22px] fill-[#FE711F] text-[#FE711F]"
                    key={starIndex}
                  />
                ))}
              </div>
            </div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
