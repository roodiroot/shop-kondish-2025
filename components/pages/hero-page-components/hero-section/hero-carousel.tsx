import Image from "next/image";

import { HeroScreens } from "@/data/hero-screen-api";
import CarouselComponent from "./carousel-component";
import StaticComponent from "./static-component";

interface HeroCarouselProps {
  heroScreens?: HeroScreens[];
}

const HeroCarousel: React.FC<HeroCarouselProps> = ({ heroScreens }) => {
  return (
    <div className="py-4 overflow-hidden -mx-4 sm:mx-0">
      {heroScreens?.length ? <CarouselComponent heroScreens={heroScreens} /> : <StaticComponent />}
      <h1 className="sr-only uppercase font-thin text-xl sm:text-2xl text-[#FB4C01]">
        Устанавливаем и продаем кондиционеры.
      </h1>
    </div>
  );
};

export default HeroCarousel;
