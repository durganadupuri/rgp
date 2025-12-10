export const metadata = {
  title: "Export | RGP Swaadh Farms",
  description:
    "Learn about RGP Swaadh Farms' export services including food processing, exports to markets and international trade.",
};

import ExportHero from "@/components/ExportHero";
import ExportGrid from "@/components/ExportGrid";
export default function ExportPage() {
  return <div>
    <ExportHero/>
    <ExportGrid/>
  </div>; 
}
