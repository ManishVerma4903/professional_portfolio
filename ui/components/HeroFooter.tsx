"use client";
import React, { useEffect, useState } from "react";
import AnimatedArrow from "./AnimatedArrow";
import AnimatedText from "./AnimatedText";

function HeroFooter() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const formatted = now.toLocaleTimeString("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      });
      setTime(formatted);
    };

    updateTime(); // set immediately

    const interval = setInterval(updateTime, 1000); // update every second

    return () => clearInterval(interval); // cleanup
  }, []);

  return (
    <div className="w-full font-sans flex flex-col md:flex-row gap-6 md:gap-0 items-center justify-between text-center md:text-left">
      <div>
        <h1 className="text-xs text-[var(--text-color)]">
          Running on caffeine and commits
        </h1>
        <h1>Shipping code at Garantie</h1>
      </div>
      <a
        href="#work"
        onClick={(e) => {
          e.preventDefault(); // 🚨 stop instant jump

          const section = document.getElementById("work");
          if (section) {
            section.scrollIntoView({
              behavior: "smooth",
            });
          }
        }}
        className="hidden md:flex cursor-pointer flex-col items-center"
      >
        <AnimatedText name="Scroll" move={false} size="14px" />
        <AnimatedArrow />
      </a>
      <div className="hidden md:block">
        <h1>Live in Gurgaon, India</h1>
        <h1 className="text-xs text-[var(--text-color)]">
          {time} GMT+5:30
        </h1>
      </div>
    </div>
  );
}

export default HeroFooter;