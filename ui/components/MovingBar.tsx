import React from "react";
import { motion } from "motion/react";

interface Props {
  delay?: number;
  direction?: "x" | "y";
  width?: string;
}

function MovingBar({ delay = 0, direction = "y", width = "100%" }: Props) {
  const isVertical = direction === "y";

  return (
    <div
      className={`relative ${isVertical ? "h-full w-[0.75px]" : "h-[0.75px]"
        } bg-[var(--bar-color)] overflow-hidden`}
      style={!isVertical ? { width } : {}}
    >
      <motion.div
        className={`absolute ${isVertical ? "w-full h-16" : "h-full w-16"} ${isVertical
          ? "bg-gradient-to-b from-transparent via-[white] to-transparent"
          : "bg-gradient-to-r from-transparent via-[white] to-transparent"
          }`}
        animate={
          isVertical
            ? { top: ["-20%", "110%", "-20%"] }
            : { left: ["-20%", "110%", "-20%"] }
        }
        transition={{
          delay: delay,
          duration: 6,
          ease: "linear",
          repeat: Infinity,
          repeatDelay: 2,
          times: [0, 0.5, 1],
        }}
      />


    </div>
  );
}

export default MovingBar;
