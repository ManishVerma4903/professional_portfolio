import React from "react";
import AnimatedText from "./AnimatedText";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import MoveText from "./MoveText";
import MovingBar from "./MovingBar";

function HeroText() {
  const { scrollY } = useScroll();

  const parent = {
    initial: {},
    hover: {
      transition: {
        staggerChildren: 0.04,
      },
    },
  };

  const transformY = useTransform(scrollY, [0, 500], [0, -200]);

  const smoothY = useSpring(transformY, {
    stiffness: 200,
    damping: 20,
  });
  const opacity = useTransform(scrollY, [0, 100], [1, 0]);

  return (
    <div className="hidden sm:flex mb-20 sm:mb-30 overflow-x-hidden mt-28 sm:mt-20 text-[10vw] md:text-[120px] lg:text-[180px] flex-col items-center justify-center font-bold py-10 tracking-tight uppercase leading-[1] z-10">
      {/* Top Heading */}
      <div className="overflow-y-hidden">
        <MoveText name="hey There!" />
      </div>

      {/* Middle Row */}
      <motion.div
        className="text-xs sm:text-sm tracking-normal flex items-center w-full gap-2 sm:gap-4 px-4 sm:px-10 md:px-20 z-10 relative"
        variants={parent}
        initial="initial"
        style={{
          y: smoothY,
          opacity: opacity,
        }}
      >
        <AnimatedText name="Manish Verma" />

        <div className="flex-1">
          <MovingBar direction="x" />
        </div>

        <AnimatedText name="Software Developer" />
      </motion.div>

      {/* Bottom Heading */}
      <MoveText
        name="i am manish"
        range={[0, 150]}
        transformRange={[0, 200]}
        outlinedText="manish"
      />
    </div>
  );
}

export default HeroText;
