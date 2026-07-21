import React from "react";
import { motion, Variants } from "motion/react";

function Flower({
  size = 50,
  color = "#ff2d6f",
  visibleText = true,
  allowHover = true,
  scaleUp = false,
  opacity = 1,
}: {
  size?: number;
  color?: string;
  visibleText?: boolean;
  allowHover?: boolean;
  scaleUp?: boolean;
  opacity?: number;
}) {
  const text: Variants = {
    initial: { opacity: 0 },
    hover: { opacity: 1 },
  };

  const flower: Variants = {
    initial: { scale: 1, opacity: opacity },
    hover: {
      scale: scaleUp ? 2 : 0.8,
      transition: { ease: "easeInOut" },
    },
  };

  const petal: Variants = {
    initial: { fill: color },
    hover: { fill: scaleUp ? color : "white" },
  };

  return (
    <motion.div
      className="relative w-fit h-fit"
      initial="initial"
      whileHover={allowHover ? "hover" : undefined}
    >
      {/* Circular Text */}
      {visibleText && !scaleUp && (
        <motion.svg
          viewBox="0 0 200 200"
          width={size}
          height={size}
          variants={text}
          animate={{ rotate: 360 }}
          transition={{
            rotate: {
              duration: 8,
              ease: "linear",
              repeat: Infinity,
            },
          }}
        >
          <defs>
            <path
              id="circle"
              d="
                M 100, 100
                m -75, 0
                a 75,75 0 1,1 150,0
                a 75,75 0 1,1 -150,0
              "
            />
          </defs>

          <text fontSize="16" fill="white" fontWeight="bold" letterSpacing="2">
            <textPath href="#circle" textLength="470" lengthAdjust="spacing">
              &nbsp;● SCROLL DOWN FOR MY STUFF
            </textPath>
          </text>
        </motion.svg>
      )}

      {/* Flower */}
      <motion.svg
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        width={size}
        height={size}
        viewBox="0 0 100 100"
        variants={flower}
        animate={{ rotate: 360 }}
        transition={{
          rotate: {
            duration: 5,
            repeat: Infinity,
            ease: "linear",
          },
        }}
      >
        {[...Array(14)].map((_, i) => (
          <motion.rect
            key={i}
            x="48"
            y="10"
            width="8"
            height="40"
            transform={`rotate(${(i * 360) / 14} 50 50)`}
            variants={petal}
          />
        ))}
      </motion.svg>
    </motion.div>
  );
}

export default Flower;
