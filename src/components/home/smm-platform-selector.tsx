"use client";

import Image from "next/image";
import { useState } from "react";

const platformRows = [
  [
    {
      name: "Facebook",
      icon: "/images/platform-social-icon/platform-facebook.webp",
    },
    {
      name: "Instagram",
      icon: "/images/platform-social-icon/platform-instagram.webp",
    },
    {
      name: "YouTube",
      icon: "/images/platform-social-icon/platform-youtube.webp",
    },
    {
      name: "LinkedIn",
      icon: "/images/platform-social-icon/platform-linkedin.webp",
    },
    {
      name: "X (Twitter)",
      icon: "/images/platform-social-icon/platform-x.webp",
    },
    {
      name: "TikTok",
      icon: "/images/platform-social-icon/platform-tiktok.webp",
    },
  ],
  [
    {
      name: "Telegram",
      icon: "/images/platform-social-icon/platform-telegram.webp",
    },
    {
      name: "Spotify",
      icon: "/images/platform-social-icon/platform-spotify.webp",
    },
    {
      name: "SoundCloud",
      icon: "/images/platform-social-icon/platform-soundcloud.webp",
    },
    {
      name: "Threads",
      icon: "/images/platform-social-icon/platform-threads.webp",
    },
    {
      name: "Discord",
      icon: "/images/platform-social-icon/platform-discord.webp",
    },
    {
      name: "Traffic",
      icon: "/images/platform-social-icon/platform-traffic.webp",
    },
    {
      name: "Shopee",
      icon: "/images/platform-social-icon/platform-shopee.webp",
    },
  ],
] as const;

export function SmmPlatformSelector() {
  const [selectedPlatform, setSelectedPlatform] = useState("Facebook");

  return (
    <div className="relative -mt-4 bg-surface px-gutter pb-12 sm:-mt-6 lg:-mt-6">
      <div className="home-container">
        <div
          aria-label="Select a social media platform"
          className="mx-auto max-w-[76rem] space-y-3"
          role="group"
        >
          {platformRows.map((platforms, rowIndex) => (
            <div
              className={
                rowIndex === 0
                  ? "grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6"
                  : "grid grid-cols-2 gap-3 sm:grid-cols-4 xl:grid-cols-7"
              }
              key={rowIndex}
            >
              {platforms.map((platform) => {
                const isSelected = selectedPlatform === platform.name;

                return (
                  <button
                    aria-pressed={isSelected}
                    className={`flex h-12 w-full min-h-0 items-center justify-center gap-1.5 rounded-sm px-1.5 text-[0.8125rem] font-medium transition-colors duration-200 focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:gap-2 sm:px-2 sm:text-sm ${
                      isSelected
                        ? "home-primary-link"
                        : "home-pattern-card border border-brand/35 text-foreground hover:border-brand/70 hover:text-brand"
                    }`}
                    key={platform.name}
                    onClick={() => setSelectedPlatform(platform.name)}
                    type="button"
                  >
                    <Image
                      alt=""
                      aria-hidden="true"
                      className="size-5 shrink-0 object-contain sm:size-6"
                      height={32}
                      sizes="24px"
                      src={platform.icon}
                      width={32}
                    />
                    <span className="whitespace-nowrap">{platform.name}</span>
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
