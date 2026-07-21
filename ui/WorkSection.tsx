import MotionLineBg from "@/ui/components/MotionLineBg";
import { useScroll, useTransform, useSpring, MotionValue } from "motion/react";
import React, { useRef } from "react";
import { motion } from "motion/react";
import AnimatedArrow from "./components/AnimatedArrow";
import LeetcodeStats from "@/ui/components/LeetcodeStats";
import LeetcodeHeatmap from "@/ui/components/LeetcodeHeatmap";
import LeetcodeBadges from "@/ui/components/LeetcodeBadges";
import InteractiveStatusBox from "@/ui/components/InteractiveStatusBox";
import DeveloperFuelCard from "@/ui/components/DeveloperFuelCard";
import PixelArtGrid from "@/ui/components/PixelArtGrid";

const text =
  "Turning ideas into thoughtful digital products from 0→1 with code and curiosity.".split(
    " ",
  );
const whiteText = ["ideas", "digital", "0→1", "curiosity"];

function AnimatedWord({
  word,
  index,
  totalWords,
  smoothProgress,
}: {
  word: string;
  index: number;
  totalWords: number;
  smoothProgress: MotionValue<number>;
}) {
  const start = index / totalWords;
  const end = start + 0.03;

  const cleanedWord = word.replace(".", "");
  const isHighlight = whiteText.includes(cleanedWord);

  const color = useTransform(
    smoothProgress,
    [start, end],
    isHighlight ? ["#414141", "#ffffff"] : ["#3f3f46", "#414141"],
  );

  return (
    <motion.span style={{ color }} className="inline-block">
      {word + "\u00A0"}
    </motion.span>
  );
}

function WorkSection({ leetcodeData }: { leetcodeData?: any }) {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 85%", "center center"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 20,
    mass: 0.3,
  });

  return (
    <div
      ref={ref}
      className="w-full relative pt-18 gap-10 lg:gap-20 flex flex-col lg:flex-row mt-10 h-auto lg:h-screen lg:min-h-screen py-10 lg:py-0"
    >
      <MotionLineBg />

      <div className="text-3xl md:text-4xl lg:text-5xl flex flex-col gap-10 lg:gap-20 flex-1 pt-10 z-10 leading-[1.3]">
        <div className="">
          {text.map((word, index) => (
            <AnimatedWord
              key={index}
              word={word}
              index={index}
              totalWords={text.length}
              smoothProgress={smoothProgress}
            />
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-6 sm:gap-10 sm:items-center justify-between w-full lg:w-[80%]">
          <h1 className="text-sm text-zinc-400">
            Crafting thoughtful digital experiences with teams.
          </h1>
          <h1 className="text-sm text-zinc-400">
            Shipping products for the web.
          </h1>
        </div>
      </div>

      <div className="group flex-1 flex flex-col sm:flex-row gap-5 relative w-full">
        <div className="flex-1 flex flex-col gap-5">
          {/* Icons */}
          <div className="flex justify-between gap-3 sm:gap-5">
            <InteractiveStatusBox />

            {["gfg", "lc"].map((item) => (
              <a
                href={
                  item === "lc"
                    ? "https://leetcode.com/ManishVerma4903"
                    : "https://www.geeksforgeeks.org/user/manish800352t/"
                }
                target="_blank"
                rel="noopener noreferrer"
                key={item}
                className="w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center bg-[#18181b] border border-white/5 rounded-xl transition-all duration-500 hover:scale-105 hover:border-white/10 hover:bg-zinc-900/40 cursor-pointer"
              >
                <img
                  className="w-12 h-12 sm:w-16 sm:h-16"
                  src={`/${item}.png`}
                  alt={item}
                />
              </a>
            ))}
          </div>

          <DeveloperFuelCard />

          <div className="">
            <PixelArtGrid />
          </div>
        </div>

        <div className="flex-1 flex flex-col gap-5">
          <LeetcodeStats leetcodeData={leetcodeData} />
          <LeetcodeHeatmap leetcodeData={leetcodeData} />
          <LeetcodeBadges leetcodeData={leetcodeData} />
        </div>
      </div>
    </div>
  );
}

export default WorkSection;
