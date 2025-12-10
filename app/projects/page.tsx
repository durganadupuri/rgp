export const metadata = {
  title: "Projects | RGP Swaadh Farms",
  description:
    "Discover RGP Swaadh Farms' projects including farm development, poultry, food exports, DTCP layouts and infrastructure projects.",
};

import ProjectsHero from "@/components/ProjectsHero";
import ProjectsGrid from "@/components/ProjectsGrid";
export default function ProjectsPage() {
  return <div>
    <ProjectsHero/>
    <ProjectsGrid/>
  </div>; 
}
