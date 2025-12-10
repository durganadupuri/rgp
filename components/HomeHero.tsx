"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export default function HomeHero() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        // ✅ animate in when the section is in view, reset when it leaves
        setVisible(entry.isIntersecting);
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    // Section is below the video banner, only animates when scrolled into view
    <section ref={sectionRef} className="w-full bg-white py-16">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 md:grid-cols-2">
        {/* ================= LEFT: TEXT ================= */}
        <div
          className={[
            "space-y-6 transition-all duration-700 ease-out",
            visible
              ? "translate-x-0 opacity-100"
              : "-translate-x-10 opacity-0", // comes from left
          ].join(" ")}
        >
          {/* Yellow Accent Tag */}
          <span className="inline-block rounded-full bg-brand-yellow px-4 py-1 text-[11px] font-semibold uppercase tracking-wider text-black">
            About RGP
          </span>

          <h2 className="text-2xl font-bold leading-tight text-brand-text md:text-4xl">
            One strong partner from farm to export to infrastructure.
          </h2>

          <p className="max-w-xl text-sm leading-relaxed text-brand-muted md:text-base">
            RGP Swaadh Farms works across poultry farming, agriculture, frozen
            food exports and infrastructure projects. Our partners work with a
            single, coordinated team that understands the entire production and
            project lifecycle.
          </p>

          {/* Feature List */}
          <ul className="space-y-3 text-sm text-brand-muted">
            <li className="flex gap-3">
              <span className="mt-1 h-2 w-2 rounded-full bg-brand-yellow" />
              Farm & poultry project development with on-ground monitoring
            </li>
            <li className="flex gap-3">
              <span className="mt-1 h-2 w-2 rounded-full bg-brand-yellow" />
              Frozen food & agri exports with buyer coordination
            </li>
            <li className="flex gap-3">
              <span className="mt-1 h-2 w-2 rounded-full bg-brand-yellow" />
              DTCP layouts, industrial sheds & infrastructure support
            </li>
          </ul>

          {/* Buttons – strong red so they're clearly visible */}
          <div className="flex flex-wrap gap-4 pt-2 text-sm">
            <Link
              href="/services"
              className="relative z-10 rounded-full bg-[#FF5656] px-6 py-2.5 font-medium text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#E64545] hover:shadow-lg"
            >
              Explore Services
            </Link>

            <Link
              href="/contact"
              className="relative z-10 rounded-full border-2 border-[#FF5656] px-6 py-2.5 font-medium text-[#FF5656] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#FF5656]/10"
            >
              Contact Our Team
            </Link>
          </div>
        </div>

        {/* ================= RIGHT: IMAGE ================= */}
        <div
          className={[
            "relative h-[280px] w-full overflow-hidden rounded-2xl transition-all duration-700 ease-out md:h-[360px]",
            visible
              ? "translate-x-0 opacity-100"
              : "translate-x-10 opacity-0", // comes from right
          ].join(" ")}
        >
          <Image
            src="/home-hero.png"
            alt="RGP Farms and Export Operations"
            fill
            className="object-cover transition-transform duration-700 hover:scale-105"
            priority
          />

          {/* Soft brand overlay */}
          <div className="absolute inset-0 bg-brand-red/10" />
        </div>
      </div>
    </section>
  );
}
