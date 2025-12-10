"use client";

import { useEffect, useState } from "react";

type Slide = {
  title: string;
  subtitle: string;
  description: string;
};

const slides: Slide[] = [
  {
    title: "Farms & Field Operations",
    subtitle: "Modern agriculture in action",
    description:
      "Showcase your farm development, crop management and on-ground operations here.",
  },
  {
    title: "Poultry & Infrastructure",
    subtitle: "Sheds, facilities and layouts",
    description:
      "Highlight poultry units, sheds and related infrastructure you have built or manage.",
  },
  {
    title: "Exports & Logistics",
    subtitle: "From storage to shipment",
    description:
      "Use this space for cold storage, processing units or export logistics photos.",
  },
];

export default function AboutCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);

  // Auto-rotate slides
  useEffect(() => {
    const id = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 6000); // 6 seconds

    return () => clearInterval(id);
  }, []);

  const activeSlide = slides[activeIndex];

  return (
    <section className="pb-10 pt-2 md:pb-12">
      <div className="space-y-4 md:space-y-5">
        {/* Heading */}
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-green-600 dark:text-green-400">
              RGP In Pictures
            </p>
            <h2 className="text-base font-semibold text-slate-900 md:text-lg dark:text-slate-50">
              Visual stories from our farms, projects and export operations.
            </h2>
          </div>

          {/* Slide counter */}
          <div className="hidden text-xs text-slate-500 md:block dark:text-slate-400">
            {activeIndex + 1} / {slides.length}
          </div>
        </div>

        {/* Main slide */}
        <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-sm dark:border-slate-800 dark:bg-slate-900/40">
          {/* Image placeholder area */}
          <div className="relative h-56 w-full overflow-hidden bg-gradient-to-tr from-green-200 via-slate-100 to-yellow-100 dark:from-green-900/70 dark:via-slate-900 dark:to-yellow-900/60 md:h-72">
            {/* Minimal animation: fade & slight scale on slide change */}
            <div
              key={activeIndex}
              className="flex h-full w-full items-center justify-center px-6 text-center text-xs text-slate-700 opacity-100 transition-all duration-500 ease-out md:text-sm dark:text-slate-100"
            >
              {/* 👉 LATER: replace this block with a Next.js <Image> */}
              <div className="space-y-2">
                <p className="rounded-full border border-dashed border-slate-400/70 bg-white/50 px-3 py-1 text-[11px] font-medium text-slate-700 shadow-sm dark:border-slate-500/60 dark:bg-slate-900/60 dark:text-slate-100">
                  Your project / farm images can go here.
                </p>
                <p className="text-[11px] text-slate-600 dark:text-slate-200">
                  When you have real images, replace this placeholder with a
                  Next.js &lt;Image&gt; component for each slide.
                </p>
              </div>
            </div>
          </div>

          {/* Text info + controls */}
          <div className="flex flex-col gap-3 border-t border-slate-200 px-4 py-3 text-sm md:flex-row md:items-center md:justify-between dark:border-slate-800">
            <div className="space-y-1">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-green-700 dark:text-green-300">
                {activeSlide.subtitle}
              </p>
              <h3 className="text-sm font-semibold text-slate-900 md:text-base dark:text-slate-50">
                {activeSlide.title}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                {activeSlide.description}
              </p>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-end gap-3 pt-2 md:pt-0">
              {/* Dots */}
              <div className="flex items-center gap-1.5">
                {slides.map((_, index) => {
                  const isActive = index === activeIndex;
                  return (
                    <button
                      key={index}
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      className={`h-2.5 rounded-full transition-all duration-300 ${
                        isActive
                          ? "w-6 bg-green-600"
                          : "w-2 bg-slate-300 hover:bg-slate-400 dark:bg-slate-600 dark:hover:bg-slate-400"
                      }`}
                      aria-label={`Show slide ${index + 1}`}
                    />
                  );
                })}
              </div>

              {/* Prev / Next buttons */}
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex(
                      (prev) => (prev - 1 + slides.length) % slides.length
                    )
                  }
                  className="rounded-full border border-slate-200 bg-white px-2 py-1 text-xs text-slate-700 shadow-sm transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
                >
                  ◀
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((prev) => (prev + 1) % slides.length)
                  }
                  className="rounded-full border border-slate-200 bg-white px-2 py-1 text-xs text-slate-700 shadow-sm transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
                >
                  ▶
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
