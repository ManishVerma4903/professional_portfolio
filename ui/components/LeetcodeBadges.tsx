import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";

interface LeetcodeBadgesProps {
  leetcodeData: any;
}

export default function LeetcodeBadges({ leetcodeData }: LeetcodeBadgesProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const autoPlayRef = useRef<(() => void) | null>(null);

  const badges = leetcodeData?.badges || [];

  const handleNext = () => {
    if (badges.length === 0) return;
    setCurrentIndex((prevIndex) => (prevIndex + 1) % badges.length);
  };

  const handlePrev = () => {
    if (badges.length === 0) return;
    setCurrentIndex(
      (prevIndex) => (prevIndex - 1 + badges.length) % badges.length,
    );
  };

  useEffect(() => {
    autoPlayRef.current = handleNext;
  });

  useEffect(() => {
    if (!leetcodeData || hovered) return;
    const play = () => {
      if (autoPlayRef.current) {
        autoPlayRef.current();
      }
    };
    const interval = setInterval(play, 5000);
    return () => clearInterval(interval);
  }, [leetcodeData, hovered]);

  if (!leetcodeData) {
    return (
      <div className="w-full h-56 bg-[#171717]/60 border border-white/5 rounded-xl animate-pulse p-5 flex flex-col justify-between">
        <div className="h-3 bg-white/10 rounded w-1/4"></div>
        <div className="flex gap-4 justify-center items-center h-full">
          <div className="w-12 h-12 bg-white/10 rounded-full"></div>
          <div className="w-12 h-12 bg-white/10 rounded-full"></div>
          <div className="w-12 h-12 bg-white/10 rounded-full"></div>
        </div>
        <div className="h-2 bg-white/10 rounded w-1/3 self-end"></div>
      </div>
    );
  }

  const activeBadge = badges[currentIndex];
  const prevIndex = (currentIndex - 1 + badges.length) % badges.length;
  const nextIndex = (currentIndex + 1) % badges.length;
  const prevBadge = badges[prevIndex];
  const nextBadge = badges[nextIndex];

  const getIconUrl = (iconPath: string) => {
    return iconPath.startsWith("http")
      ? iconPath
      : `https://leetcode.com${iconPath}`;
  };

  return (
    <div
      className="w-full h-56 bg-[#171717] border border-white/5 rounded-xl p-5 flex flex-col justify-between transition-all duration-500 hover:border-white/10 relative overflow-hidden"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Background Ambient Glow */}
      <div className="absolute inset-0 pointer-events-none opacity-20 transition-all duration-700 bg-[radial-gradient(circle_at_center,_rgba(234,179,8,0.12)_0%,_rgba(0,0,0,0)_60%)]" />

      <div className="flex justify-between items-center z-10">
        <span className="text-[10px] text-zinc-400 uppercase tracking-wider font-semibold">
          Badges & Achievements
        </span>
        <div className="flex gap-1">
          <button
            onClick={handlePrev}
            className="w-6 h-6 rounded-full border border-white/5 bg-zinc-950/40 hover:bg-zinc-800 hover:border-white/10 flex items-center justify-center text-[10px] text-zinc-400 hover:text-white transition-all cursor-pointer"
          >
            &lt;
          </button>
          <button
            onClick={handleNext}
            className="w-6 h-6 rounded-full border border-white/5 bg-zinc-950/40 hover:bg-zinc-800 hover:border-white/10 flex items-center justify-center text-[10px] text-zinc-400 hover:text-white transition-all cursor-pointer"
          >
            &gt;
          </button>
        </div>
      </div>

      {/* Coverflow Carousel Content */}
      <div className="flex items-center justify-between w-full h-[60%] my-auto relative">
        {/* Left Side (Prev) */}
        {badges.length > 1 && (
          <div
            onClick={handlePrev}
            className="w-12 h-12 opacity-25 scale-75 cursor-pointer filter blur-[0.5px] transition-all hover:opacity-40 hover:scale-80 flex items-center justify-center bg-zinc-900/40 rounded-full border border-white/5"
          >
            <img
              src={getIconUrl(prevBadge.icon)}
              alt={prevBadge.displayName}
              className="w-8 h-8 object-contain"
            />
          </div>
        )}

        {/* Center Active Badge */}
        <div className="w-[180px] h-[130px] flex-shrink-0 flex flex-col items-center justify-center relative overflow-visible z-20">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ scale: 0.8, opacity: 0, y: 10 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: -10 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="flex flex-col items-center justify-center gap-2"
            >
              {/* Active Badge Circle with Ambient Reflection */}
              <div className="w-20 h-20 relative flex items-center justify-center bg-zinc-900/60 rounded-full p-3 border border-white/10 shadow-[0_0_20px_rgba(234,179,8,0.08)] transition-all duration-300 hover:scale-105">
                <img
                  src={getIconUrl(activeBadge.icon)}
                  alt={activeBadge.displayName}
                  className="w-14 h-14 object-contain filter drop-shadow-[0_2px_8px_rgba(234,179,8,0.25)]"
                />
              </div>

              {/* Badge Display Name & Date */}
              <div className="text-center mt-1">
                <span className="text-[10px] text-zinc-100 font-medium block truncate max-w-[150px]">
                  {activeBadge.displayName}
                </span>
                <span className="text-[8px] text-zinc-500 block mt-0.5">
                  Earned{" "}
                  {new Date(activeBadge.creationDate).toLocaleDateString(
                    "en-US",
                    { month: "short", year: "numeric" },
                  )}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right Side (Next) */}
        {badges.length > 2 && (
          <div
            onClick={handleNext}
            className="w-12 h-12 opacity-25 scale-75 cursor-pointer filter blur-[0.5px] transition-all hover:opacity-40 hover:scale-80 flex items-center justify-center bg-zinc-900/40 rounded-full border border-white/5"
          >
            <img
              src={getIconUrl(nextBadge.icon)}
              alt={nextBadge.displayName}
              className="w-8 h-8 object-contain"
            />
          </div>
        )}
      </div>

      {/* Page indicator dots */}
      <div className="flex justify-center gap-1.5 z-10">
        {badges.map((_: any, idx: any) => (
          <div
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={`h-1 rounded-full transition-all duration-300 cursor-pointer ${
              idx === currentIndex
                ? "w-4 bg-yellow-500/80"
                : "w-1 bg-zinc-700/50 hover:bg-zinc-600"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
