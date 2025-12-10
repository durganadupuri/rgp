export const metadata = {
  title: "Farms | RGP Swaadh Farms",
  description:
    "Explore RGP Swaadh Farms' farms including modern agriculture, poultry, food exports and infrastructure projects.",
};

import FarmHero from "@/components/FarmHero";
import FarmGrid from "@/components/FarmGrid";
export default function FarmsPage() {
  return <div>
    <FarmHero/>
    <FarmGrid/>
  </div>; 
}
