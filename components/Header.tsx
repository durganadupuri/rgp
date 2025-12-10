"use client";

import Link from "next/link";
import { useState } from "react";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/export", label: "Export Division" },
  { href: "/farms", label: "Farm Division" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    // ✅ MAIN HEADER BACKGROUND COLOR
    // 👉 Change bg-[#D2042D] to your new color anytime
    <header className="bg-[#FF5656]">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:py-4">
        {/* ================= BRAND ================= */}
        <div className="flex items-center gap-3">
          {/* ✅ LOGO CIRCLE BACKGROUND COLOR */}
          {/* 👉 Change bg-white or text-[#D2042D] here if needed */}
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-xs font-extrabold tracking-wider text-[#D2042D]">
            RGP
          </div>

          {/* ✅ BRAND TEXT FONT + COLOR */}
          {/* 👉 Font is Playfair Display (from layout.tsx) */}
          {/* 👉 Change text-white color here if you want */}
          <div
            className="flex flex-col leading-tight"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            <span className="text-sm font-semibold uppercase tracking-[0.26em] text-white">
              RGP Swaadh Farms
            </span>
            <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-white/80">
              Poultry • Agriculture • Exports
            </span>
          </div>
        </div>

        {/* ================= DESKTOP NAVIGATION ================= */}
        <nav className="hidden items-center gap-8 text-sm md:flex">
          {navItems.slice(0, -1).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              // ✅ NAV LINK COLOR
              // 👉 Change text-white / hover:text-white/80 here
              className="relative text-white transition hover:text-white/80"
            >
              {item.label}
            </Link>
          ))}

          {/* ================= CTA BUTTON ================= */}
          <Link
            href="/contact"
            // ✅ CTA BACKGROUND + TEXT COLOR
            // 👉 Change bg-white or text-[#D2042D] here
            className="rounded-full bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-[#D2042D] shadow-sm transition hover:bg-white/90"
          >
            Enquiry
          </Link>
        </nav>

        {/* ================= MOBILE MENU BUTTON ================= */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          // ✅ MOBILE BUTTON BORDER + TEXT COLOR
          // 👉 Change border-white/70 or text-white here
          className="inline-flex items-center justify-center rounded-md border border-white/70 px-2 py-1 text-xs font-semibold text-white md:hidden"
          aria-label="Toggle menu"
        >
          <span className="mr-1">{isOpen ? "✕" : "☰"}</span>
          <span>Menu</span>
        </button>
      </div>

      {/* ================= MOBILE NAV DROPDOWN ================= */}
      {isOpen && (
        <div
          // ✅ MOBILE DROPDOWN BACKGROUND COLOR
          // 👉 Change bg-[#B50327] to a darker/lighter red if you want
          className="bg-[#B50327] md:hidden"
        >
          <nav className="mx-auto flex max-w-7xl flex-col px-4 py-3 text-sm">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                // ✅ MOBILE LINK HOVER COLOR
                // 👉 Change hover:bg-white/10 here
                className="rounded-md px-2 py-2 text-white hover:bg-white/10"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
