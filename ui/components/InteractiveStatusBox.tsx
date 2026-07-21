import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

const statuses = [
  { label: "Coding", icon: "💻", color: "text-blue-400" },
  { label: "Coffee", icon: "☕", color: "text-amber-400" },
  { label: "Learning", icon: "📚", color: "text-emerald-400" },
  { label: "Gaming", icon: "🎮", color: "text-purple-400" },
  { label: "Sleeping", icon: "💤", color: "text-indigo-400" },
];

export default function InteractiveStatusBox() {
  const [index, setIndex] = useState(0);

  const handleClick = () => {
    setIndex((prev) => (prev + 1) % statuses.length);
  };

  const current = statuses[index];

  return (
    <motion.div
      onClick={handleClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="w-24 h-24 sm:w-28 sm:h-28 bg-[#18181b] border border-white/5 rounded-xl flex flex-col items-center justify-center cursor-pointer relative overflow-hidden group select-none transition-all duration-300 hover:border-white/10"
    >
      {/* Tiny Header */}
      <span className="absolute top-2 sm:top-2.5 text-[7px] sm:text-[8px] font-bold text-zinc-500 uppercase tracking-widest">
        Current State
      </span>

      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 10, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -10, scale: 0.8 }}
          transition={{ duration: 0.2 }}
          className="flex flex-col items-center gap-1 sm:gap-1.5 mt-2"
        >
          <span className="text-2xl sm:text-3xl filter drop-shadow-[0_2px_8px_rgba(255,255,255,0.05)]">
            {current.icon}
          </span>
          <span
            className={`text-[8px] sm:text-[9px] font-bold uppercase tracking-wider ${current.color}`}
          >
            {current.label}
          </span>
        </motion.div>
      </AnimatePresence>

      {/* Pulsing Hint Footer */}
      <span className="absolute bottom-1.5 sm:bottom-2 text-[5px] sm:text-[6px] text-zinc-600 uppercase tracking-wider animate-pulse">
        Click to change
      </span>
    </motion.div>
  );
}
