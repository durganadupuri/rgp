export const metadata = {
  title: "Services | RGP Swaadh Farms",
  description:
    "Explore RGP services including farm development, poultry projects, food processing & exports, DTCP layouts and project consulting.",
};

import ServicesHero from "@/components/ServicesHero";
import ServicesGrid from "@/components/ServicesGrid";
export default function ServicesPage() {
  return <div>
    <ServicesHero/>
    <ServicesGrid/>
  </div>;
}
