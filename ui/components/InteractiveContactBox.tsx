import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

export default function InteractiveContactBox() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText("manishverma.dev@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      onClick={handleCopy}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="w-28 h-28 bg-[#18181b] border border-white/5 rounded-xl flex flex-col items-center justify-center cursor-pointer relative overflow-hidden group select-none transition-all duration-300 hover:border-white/10"
    >
      {/* Availability Radar dot */}
      <div className="absolute top-2.5 right-2.5 flex items-center gap-1">
        <span className="relative flex h-1.5 w-1.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
        </span>
      </div>

      <AnimatePresence mode="wait">
        {!copied ? (
          <motion.div
            key="connect"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="flex flex-col items-center justify-center gap-1.5"
          >
            {/* Minimal Mail SVG Icon */}
            <svg
              className="w-6 h-6 text-zinc-400 group-hover:text-emerald-400 transition-colors duration-300"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25H4.5A2.25 2.25 0 012.25 17.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5H4.5a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
              />
            </svg>
            <span className="text-[9px] font-semibold text-zinc-500 group-hover:text-zinc-300 transition-colors uppercase tracking-widest text-center px-1">
              Hire Me
            </span>
          </motion.div>
        ) : (
          <motion.div
            key="copied"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="flex flex-col items-center justify-center gap-1"
          >
            {/* Checkmark SVG Icon */}
            <svg
              className="w-6 h-6 text-emerald-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 13l4 4L19 7"
              />
            </svg>
            <span className="text-[8px] font-bold text-emerald-400 uppercase tracking-widest">
              Copied Email
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
