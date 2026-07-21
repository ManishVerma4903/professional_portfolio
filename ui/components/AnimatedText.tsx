import React from "react";
import { motion, useScroll, useTransform, useSpring } from "motion/react";

function AnimatedText({ name, move = true, size = "18px" }: { name: string, move?: boolean, size?: string }) {
  const text = name.split("");
  const parent = {
    initial: {},
    hover: {
      transition: {
        staggerChildren: 0.04,
      },
    },
  };

  const topText = {
    initial: { y: "0%" },
    hover: { y: "-100%" },
  };

  const bottomText = {
    initial: { y: "100%" },
    hover: { y: "0%" },
  };

  const { scrollY } = useScroll();

  const transformY = useTransform(scrollY, [0, 500], [0, -200]);

  const smoothY = useSpring(transformY, {
    stiffness: 200,
    damping: 20,
  });

  return (
    <div className="overflow-hidden">
      <motion.div
        className="relative text-[var(--text-color)] overflow-hidden whitespace-nowrap"
        variants={parent}
        initial="initial"
        whileHover="hover"
        style={move ? { y: smoothY, fontSize: size } : { fontSize: size }}
      >
        {/* Top text - in normal flow to give container height */}
        <div className="whitespace-nowrap">
          {text.map((item, index) => (
            <motion.span
              key={index}
              className="inline-block will-change-transform"
              variants={topText}
              transition={{
                delay: 0.04 * index,
                duration: 0.6,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {item === " " ? "\u00A0\u00A0" : item}
            </motion.span>
          ))}
        </div>

        {/* Bottom text - absolute positioned, starts hidden below */}
        <div className="absolute top-0 left-0 whitespace-nowrap">
          {text.map((item, index) => (
            <motion.span
              key={index}
              className="inline-block will-change-transform"
              variants={bottomText}
              transition={{
                delay: 0.04 * index,
                duration: 0.6,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {item === " " ? "\u00A0\u00A0" : item}
            </motion.span>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

export default AnimatedText;
