"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

const paymentLogos = [
  // Top ring (cx=700, cy=105, rx=300, ry=158): Amex (160°), Rocket (90°), Mastercard (20°)
  {
    id: "amex",
    src: "/images/payment-methods-icon/american-express.png",
    alt: "American Express",
    style: { left: "29.9%", top: "31.8%" },
  },
  {
    id: "rocket",
    src: "/images/payment-methods-icon/Rocket.png",
    alt: "Rocket",
    style: { left: "50.0%", top: "52.6%" },
  },
  {
    id: "mastercard",
    src: "/images/payment-methods-icon/mastercard.png",
    alt: "Mastercard",
    style: { left: "70.1%", top: "31.8%" },
  },
  // Middle ring (cx=700, cy=155, rx=455, ry=198): bKash (117°), Nagad (63°)
  {
    id: "bkash",
    src: "/images/payment-methods-icon/Bkash.png",
    alt: "bKash",
    style: { left: "35.2%", top: "66.3%" },
  },
  {
    id: "nagad",
    src: "/images/payment-methods-icon/Nagad.png",
    alt: "Nagad",
    style: { left: "64.8%", top: "66.3%" },
  },
  // Bottom ring (cx=700, cy=210, rx=625, ry=235): Visa (134°), UnionPay (90°), Upay (46°)
  {
    id: "visa",
    src: "/images/payment-methods-icon/Visa.png",
    alt: "Visa",
    style: { left: "19.0%", top: "75.8%" },
  },
  {
    id: "unionpay",
    src: "/images/payment-methods-icon/UnionPay.png",
    alt: "UnionPay",
    style: { left: "50.0%", top: "89.0%" },
  },
  {
    id: "upay",
    src: "/images/payment-methods-icon/Upay.png",
    alt: "Upay",
    style: { left: "81.0%", top: "75.8%" },
  },
];

const orbitalDots = [
  // Top ring: between Amex & Rocket (125°), between Rocket & Mastercard (55°)
  { id: "dot-1", cx: 528, cy: 234 },
  { id: "dot-2", cx: 872, cy: 234 },
  // Middle ring: left-upper (152°), center-bottom (90°), right-upper (28°)
  { id: "dot-3", cx: 298, cy: 248 },
  { id: "dot-4", cx: 700, cy: 353 },
  { id: "dot-5", cx: 1102, cy: 248 },
  // Bottom ring: between Visa & UnionPay (112°), between UnionPay & Upay (68°)
  { id: "dot-6", cx: 466, cy: 428 },
  { id: "dot-7", cx: 934, cy: 428 },
];

export function PaymentMethodsSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="payment-methods-title"
      className="relative overflow-hidden bg-background py-16 text-foreground sm:py-20 lg:py-24"
    >
      <div className="home-container">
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

          {/* Badge */}
          <span className="rounded-md border border-brand/35 bg-surface-raised px-3 py-1 font-mono text-[0.7rem] font-medium tracking-[0.12em] text-brand">
            Payment Methods
          </span>

          {/* Main Heading */}
          <h2
            className="mt-4 font-heading text-[clamp(1.75rem,2.5vw,1.75rem)] font-bold leading-tight text-brand"
            id="payment-methods-title"
          >
            10+ Payment Methods Available
          </h2>

          {/* Subheading */}
          <p className="mt-3 font-heading text-[clamp(1.75rem,2.5vw,1.75rem)] font-bold leading-tight text-foreground">
            For International User and Local Users
          </p>

          {/* Description */}
          <p className="mx-auto mt-4 max-w-[56rem] font-sans text-[14px] font-medium leading-[1.65] text-text-muted">
            Visa, Mastercard, American Express, UnionPay, bKash, Nagad, Rocket,
            Upay, OK Wallet, Tap, Islamic Wallet, CellFin, MTB, CityTouch,
            Dmoney, MCash, DBL Nexus, and MeghnaPay — all accepted.
            <br />
            Every transaction is verified through Pay Station and EPS gateways.
          </p>
        </div>

        {/* Create Account CTA */}
        <div className="mt-8 flex justify-center">
          <Link
            className="home-primary-link min-h-0 gap-2.5 px-8 py-3 font-sans text-[16px] font-semibold leading-[150%]"
            href="#"
          >
            Create An Account
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
        </div>

        {/* Payment Orbital Graphic */}
        <div className="relative mx-auto mt-10 aspect-[1400/600] w-full max-w-[70rem] sm:mt-12 sm:aspect-[1400/500]">
          {/* Soft ambient orange-amber glow along the lower orbital curve */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-[16%] top-[28%] bottom-[8%] rounded-full bg-[radial-gradient(ellipse_at_50%_58%,rgb(254_113_31/0.11),transparent_72%)] blur-2xl dark:bg-[radial-gradient(ellipse_at_50%_58%,rgb(254_113_31/0.14),transparent_72%)]"
          />

          {/* Three-layer elliptical orbital SVG (dark mode) */}
          <svg
            aria-hidden="true"
            className="hidden h-full w-full dark:block"
            preserveAspectRatio="none"
            viewBox="0 0 1400 500"
          >
            <defs>
              <linearGradient
                id="orbit-fill-dark-3"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="0%" stopColor="#000000" stopOpacity="0" />
                <stop offset="32%" stopColor="#140b06" stopOpacity="0.45" />
                <stop offset="72%" stopColor="#26150b" stopOpacity="0.78" />
                <stop offset="100%" stopColor="#351d0f" stopOpacity="0.86" />
              </linearGradient>
              <linearGradient
                id="orbit-fill-dark-2"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="0%" stopColor="#000000" stopOpacity="0" />
                <stop offset="30%" stopColor="#170c06" stopOpacity="0.52" />
                <stop offset="72%" stopColor="#2c180c" stopOpacity="0.82" />
                <stop offset="100%" stopColor="#3d2211" stopOpacity="0.88" />
              </linearGradient>
              <linearGradient
                id="orbit-fill-dark-1"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="0%" stopColor="#000000" stopOpacity="0" />
                <stop offset="28%" stopColor="#1a0e07" stopOpacity="0.58" />
                <stop offset="72%" stopColor="#331c0e" stopOpacity="0.84" />
                <stop offset="100%" stopColor="#462714" stopOpacity="0.9" />
              </linearGradient>
              <linearGradient
                id="orbit-stroke-dark"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="0%" stopColor="#ffb078" stopOpacity="0" />
                <stop offset="38%" stopColor="#ffb078" stopOpacity="0.06" />
                <stop offset="78%" stopColor="#ffc99e" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#ffe1c7" stopOpacity="0.48" />
              </linearGradient>
              <filter
                id="orbit-dot-glow"
                x="-100%"
                y="-100%"
                width="300%"
                height="300%"
              >
                <feGaussianBlur stdDeviation="2.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Outer ring (Ring 3) */}
            <ellipse
              cx="700"
              cy="210"
              rx="625"
              ry="235"
              fill="url(#orbit-fill-dark-3)"
              stroke="url(#orbit-stroke-dark)"
              strokeWidth="1.25"
            />
            {/* Middle ring (Ring 2) */}
            <ellipse
              cx="700"
              cy="155"
              rx="455"
              ry="198"
              fill="url(#orbit-fill-dark-2)"
              stroke="url(#orbit-stroke-dark)"
              strokeWidth="1.25"
            />
            {/* Inner ring (Ring 1) */}
            <ellipse
              cx="700"
              cy="105"
              rx="300"
              ry="158"
              fill="url(#orbit-fill-dark-1)"
              stroke="url(#orbit-stroke-dark)"
              strokeWidth="1.25"
            />

            {/* Orbital decorative dots */}
            {orbitalDots.map((dot) => (
              <circle
                key={dot.id}
                cx={dot.cx}
                cy={dot.cy}
                r="4"
                fill="#fff6ef"
                filter="url(#orbit-dot-glow)"
                opacity="0.95"
              />
            ))}
          </svg>

          {/* Three-layer elliptical orbital SVG (light mode) */}
          <svg
            aria-hidden="true"
            className="block h-full w-full dark:hidden"
            preserveAspectRatio="none"
            viewBox="0 0 1400 500"
          >
            <defs>
              <linearGradient
                id="orbit-fill-light-3"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="0%" stopColor="#fffaf6" stopOpacity="0" />
                <stop offset="35%" stopColor="#fff2e6" stopOpacity="0.45" />
                <stop offset="78%" stopColor="#ffe5cf" stopOpacity="0.72" />
                <stop offset="100%" stopColor="#ffd9ba" stopOpacity="0.82" />
              </linearGradient>
              <linearGradient
                id="orbit-fill-light-2"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="0%" stopColor="#fffaf6" stopOpacity="0" />
                <stop offset="32%" stopColor="#ffefe0" stopOpacity="0.5" />
                <stop offset="78%" stopColor="#ffdfc4" stopOpacity="0.75" />
                <stop offset="100%" stopColor="#ffd1ab" stopOpacity="0.84" />
              </linearGradient>
              <linearGradient
                id="orbit-fill-light-1"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="0%" stopColor="#fffaf6" stopOpacity="0" />
                <stop offset="30%" stopColor="#ffebd9" stopOpacity="0.55" />
                <stop offset="78%" stopColor="#ffd8b8" stopOpacity="0.78" />
                <stop offset="100%" stopColor="#ffc89c" stopOpacity="0.86" />
              </linearGradient>
              <linearGradient
                id="orbit-stroke-light"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="0%" stopColor="#fe711f" stopOpacity="0" />
                <stop offset="38%" stopColor="#fe711f" stopOpacity="0.1" />
                <stop offset="78%" stopColor="#fe711f" stopOpacity="0.32" />
                <stop offset="100%" stopColor="#e55a0e" stopOpacity="0.48" />
              </linearGradient>
            </defs>

            {/* Outer ring (Ring 3) */}
            <ellipse
              cx="700"
              cy="210"
              rx="625"
              ry="235"
              fill="url(#orbit-fill-light-3)"
              stroke="url(#orbit-stroke-light)"
              strokeWidth="1.25"
            />
            {/* Middle ring (Ring 2) */}
            <ellipse
              cx="700"
              cy="155"
              rx="455"
              ry="198"
              fill="url(#orbit-fill-light-2)"
              stroke="url(#orbit-stroke-light)"
              strokeWidth="1.25"
            />
            {/* Inner ring (Ring 1) */}
            <ellipse
              cx="700"
              cy="105"
              rx="300"
              ry="158"
              fill="url(#orbit-fill-light-1)"
              stroke="url(#orbit-stroke-light)"
              strokeWidth="1.25"
            />

            {/* Orbital decorative dots */}
            {orbitalDots.map((dot) => (
              <circle
                key={dot.id}
                cx={dot.cx}
                cy={dot.cy}
                r="4"
                fill="#fe711f"
                opacity="0.78"
              />
            ))}
          </svg>

          {/* Payment logo badges */}
          {paymentLogos.map((logo, index) => (
            <motion.div
              animate={reduceMotion ? undefined : { x: [0, 4, 0, -4, 0] }}
              transition={
                reduceMotion
                  ? undefined
                  : {
                      duration: 4.8 + (index % 4) * 0.55,
                      delay: index * 0.23,
                      ease: "easeInOut",
                      repeat: Infinity,
                    }
              }
              key={logo.id}
              style={logo.style}
              className="absolute flex size-7.5 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-[0_4px_14px_rgb(254_113_31/0.16)] ring-1 ring-black/8 sm:size-11 md:size-13 lg:size-14 dark:shadow-[0_0_22px_rgb(255_255_255/0.24),0_6px_16px_rgb(0_0_0/0.65)] dark:ring-white/25"
            >
              <Image
                alt={logo.alt}
                className="h-auto max-h-4 w-auto max-w-4 object-contain sm:max-h-6.5 sm:max-w-6.5 md:max-h-8 md:max-w-8 lg:max-h-8.5 lg:max-w-8.5"
                height={40}
                src={logo.src}
                width={40}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
