import Hero from "@/components/landing/Hero";
import Marquee from "@/components/landing/Marquee";
import Featured from "@/components/landing/Featured";
import BuilderTeaser from "@/components/landing/BuilderTeaser";
import Story from "@/components/landing/Story";
import Offers from "@/components/landing/Offers";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <Featured />
      <BuilderTeaser />
      <Story />
      <Offers />
    </>
  );
}
