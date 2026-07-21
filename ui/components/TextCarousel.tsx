"use client";

import React, { useEffect, useState } from "react";
import { motion } from "motion/react";

function TextCarousel({ texts }: { texts: string[] }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index >= texts.length - 1) return;

    const timeout = setTimeout(() => {
      setIndex((prev) => prev + 1);
    }, 1000);

    return () => clearTimeout(timeout);
  }, [index, texts.length]);

  return (
    <div className="overflow-hidden h-[80px]">
      <motion.div
        animate={{ y: `-${index * 80}px` }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
      >
        {texts.map((item, i) => (
          <h1
            key={i}
            className="text-7xl font-bold tracking-wide uppercase h-[80px]"
          >
            {item}
          </h1>
        ))}
      </motion.div>
    </div>
  );
}

export default TextCarousel;
