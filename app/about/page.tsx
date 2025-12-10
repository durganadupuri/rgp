export const metadata = {
  title: "About RGP | Agriculture, Exports & Infrastructure",
  description:
    "Learn about RGP Swaadh Farms, our vision, mission and work across modern agriculture, poultry, food exports and infrastructure projects.",
};

import AboutHero from "@/components/AboutHero";
import AboutOverview from "@/components/AboutOverview";
import AboutCarousel from "@/components/AboutCarousel";

// app/about/page.tsx
export default function AboutPage() {
  return <div>
    <AboutCarousel/>
    <AboutHero/>
    <AboutOverview/>
  </div>;
}
