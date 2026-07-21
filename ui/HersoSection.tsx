import React from "react";
import Navbar from "./Navbar";
import HeroText from "@/ui/components/HeroText";
import Flower from "@/ui/components/Flower";
import HeroFooter from "@/ui/components/HeroFooter";

function HersoSection() {
  return (
    <div id="home">
      <div className="flex flex-col sm:flex-row items-center justify-between fixed top-0 sm:top-7 left-0 w-full px-4 sm:px-10 py-3 sm:py-0 z-30 bg-[#0a0a0a]/80 sm:bg-transparent backdrop-blur-md sm:backdrop-blur-none border-b border-white/5 sm:border-0 gap-2 sm:gap-0">
        <div className="flex ">
          <h1 className="text-2xl font-bold">Manish Verma</h1>
          <div className="pt-1">
            <Flower size={10} scaleUp={true} />
          </div>
        </div>

        <Navbar />
      </div>

      <HeroText />
      <HeroFooter />
    </div>
  );
}

export default HersoSection;
