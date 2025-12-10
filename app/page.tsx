import Image from "next/image";
import HomeHero from "@/components/HomeHero";
import HomeDivisions from "@/components/HomeDivisions";
import HomeBannerVideo from "@/components/HomeBannerVideo";

export default function Home() {
  return (
    <>
    <HomeBannerVideo />
    <HomeHero />
    <HomeDivisions />
    </>
  );
}
