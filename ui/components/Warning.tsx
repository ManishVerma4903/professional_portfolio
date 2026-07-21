import { motion } from "motion/react";

function WarningIcon() {
  return (
    <div className="relative flex flex-col items-center justify-center gap-2 w-16">
      {/* Icon Container */}
      <div className="relative flex items-center justify-center w-14 h-14">
        {/* Glow */}
        <motion.div
          className="absolute w-12 h-12 rounded-full bg-yellow-500 blur-xl"
          animate={{ opacity: [0.2, 0.6, 0.2] }}
          transition={{ duration: 1.6, repeat: Infinity }}
        />

        {/* Triangle */}
        <motion.svg
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#facc15"
          strokeWidth="2"
          className="relative"
          animate={{
            scale: [1, 1.1, 1],
            stroke: ["#facc15", "#f97316", "#facc15"],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <path d="M10.29 3.86l-8.18 14A2 2 0 0 0 3.82 21h16.36a2 2 0 0 0 1.71-3.14l-8.18-14a2 2 0 0 0-3.42 0z" />

          {/* blinking exclamation */}
          <motion.path
            d="M12 9v4"
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.2, repeat: Infinity }}
          />

          <circle cx="12" cy="17" r="1" fill="#facc15" />
        </motion.svg>
      </div>

      {/* Warning Text */}
      <motion.p
        className="text-xs tracking-[0.25em] text-yellow-400 font-semibold"
        animate={{ opacity: [1, 0.4, 1] }}
        transition={{ duration: 1.4, repeat: Infinity }}
      >
        WARNING
      </motion.p>
    </div>
  );
}

export default WarningIcon;
