"use client";

import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
import Flower from "@/ui/components/Flower";
import WarningIcon from "@/ui/components/Warning";
import TextCarousel from "@/ui/components/TextCarousel";

function LoadingPage() {
  const [progress, setProgress] = useState(0);
  const [exit, setExit] = useState(false);
  const [visible, setVisible] = useState(true);

  const textArr = ["creator", "developer", "CURIOUS MINDS"];

  useEffect(() => {
    // Force scroll to top and lock scrolling completely
    window.scrollTo(0, 0);
    document.body.style.overflow = "hidden";
    document.body.style.height = "100vh";
    document.documentElement.style.overflow = "hidden";

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);

          setTimeout(() => {
            setExit(true);
          }, 800);

          return 100;
        }
        return prev + 1;
      });
    }, 25);

    return () => {
      clearInterval(interval);
    };
  }, []);

  // Unlock scroll when loader is removed
  useEffect(() => {
    if (!visible) {
      document.body.style.overflow = "";
      document.body.style.height = "";
      document.documentElement.style.overflow = "";
    }
  }, [visible]);

  // remove loader after animation
  if (!visible) return null;

  return (
    <motion.div
      className="fixed inset-0 bg-black text-white z-50 flex flex-col justify-between px-12 py-10 overflow-hidden"
      initial={{ height: "100vh" }}
      animate={exit ? { height: 0 } : { height: "100vh" }}
      transition={{
        duration: 1.2,
        ease: [0.76, 0, 0.24, 1],
      }}
      onAnimationComplete={() => {
        if (exit) setVisible(false);
      }}
    >
      {/* TOP */}
      <div className="flex items-center justify-between">
        <h1 className="text-4xl font-mono">{progress}%</h1>
        <Flower size={50} allowHover={false} />
      </div>

      {/* CENTER */}
      <div className="flex flex-col items-center text-center gap-6">
        <p className="text-gray-400 tracking-widest text-sm">
          THIS PORTFOLIO HAS BEEN CRAFTED FOR
        </p>

        <TextCarousel texts={textArr} />

        <p className="text-gray-400">
          BY <span className="text-white font-semibold">MANISH VERMA</span>
        </p>

        <div className="flex items-center gap-6 mt-6">
          <div className="border border-gray-700 px-6 py-4 flex items-center justify-center">
            <WarningIcon />
          </div>

          <div className="border border-gray-600 px-6 py-4 text-sm text-gray-300 max-w-[260px] uppercase text-left">
            Warning:
            <br />
            late-night debugging
            <br />
            experimental ideas
            <br />
            and too much caffeine
          </div>
        </div>
      </div>

      {/* BOTTOM */}
      <div className="flex items-end justify-between text-gray-500 text-xs">
        <p>MANISHVERMA.DEV</p>

        <div className="w-[40%] h-[2px] bg-[#414141]">
          <motion.div
            className="h-full bg-white"
            style={{ width: `${progress}%` }}
          />
        </div>

        <p>SOFTWARE DEVELOPER</p>
      </div>
    </motion.div>
  );
}

export default LoadingPage;
