"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function HomeBannerVideo() {
  const [progress, setProgress] = useState(0);
  const [enableScrollFade, setEnableScrollFade] = useState(false);

  useEffect(() => {
    // ✅ Enable fade ONLY on screens wider than 768px (desktop/tablet)
    const mediaQuery = window.matchMedia("(min-width: 768px)");
    setEnableScrollFade(mediaQuery.matches);

    const handleResize = () => {
      setEnableScrollFade(mediaQuery.matches);
    };

    mediaQuery.addEventListener("change", handleResize);

    // ✅ Scroll handler
    const handleScroll = () => {
      if (!enableScrollFade) return;

      const fadeDistance = window.innerHeight * 0.6;
      const y = window.scrollY;
      const p = Math.min(Math.max(y / fadeDistance, 0), 1);
      setProgress(p);
    };

    if (enableScrollFade) {
      window.addEventListener("scroll", handleScroll);
    }

    return () => {
      mediaQuery.removeEventListener("change", handleResize);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [enableScrollFade]);

  // ✅ If mobile, force full opacity & no movement
  const overlayOpacity = enableScrollFade ? 1 - progress : 1;
  const translateY = enableScrollFade ? progress * 30 : 0;

  return (
    <section className="relative h-[calc(100vh-64px)] w-full overflow-hidden">
      {/* ✅ STATIC VIDEO */}
      <video
        className="absolute inset-0 h-full w-full object-cover"
        src="/banner.mp4"
        autoPlay
        muted
        loop
        playsInline
      />

      {/* ✅ DARK OVERLAY */}
      <div className="absolute inset-0 bg-black/55" />

      {/* ✅ TEXT OVERLAY */}
      <div
        className="relative z-10 flex h-full w-full flex-col items-center justify-center px-6 text-center text-white"
        style={{
          opacity: overlayOpacity,
          transform: `translateY(${translateY}px)`,
          transition: enableScrollFade
            ? "opacity 0.05s linear, transform 0.05s linear"
            : "none",
        }}
      >
        <p className="hero-fade-up-1 text-[10px] font-semibold uppercase tracking-[0.35em] text-white/90">
          Welcome to RGP Swaadh Farms
        </p>

        <h1 className="hero-fade-up-2 mt-3 max-w-4xl text-2xl font-bold leading-tight md:text-4xl">
          Poultry, agriculture, exports & infrastructure under one integrated
          platform.
        </h1>

        <p className="hero-fade-up-2 mt-3 max-w-2xl text-xs text-white/90 md:text-sm">
          From farm development and poultry sheds to frozen food exports and
          DTCP layouts — RGP supports the entire value chain.
        </p>

        <div className="hero-fade-up-3 mt-6 flex flex-wrap justify-center gap-4 text-sm">
          <Link
            href="/services"
            className="rounded-full bg-white px-6 py-2 font-medium text-[#D2042D] shadow-sm transition hover:bg-white/90"
          >
            Explore Services
          </Link>

          <Link
            href="/contact"
            className="rounded-full border border-white px-6 py-2 font-medium text-white hover:bg-white/10"
          >
            Enquiry / Contact
          </Link>
        </div>
      </div>
    </section>
  );
}
