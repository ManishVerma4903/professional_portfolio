import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

const coffeeTypes = [
  {
    id: "espresso",
    name: "Espresso",
    icon: "☕",
    color: "text-amber-500",
    glow: "rgba(245,158,11,0.15)",
    caffeine: 80,
    prodMin: 15,
    prodMax: 30,
    focusBoost: 15,
  },
  {
    id: "latte",
    name: "Latte",
    icon: "🥛",
    color: "text-orange-300",
    glow: "rgba(253,186,116,0.15)",
    caffeine: 60,
    prodMin: 8,
    prodMax: 15,
    focusBoost: 8,
  },
  {
    id: "coldbrew",
    name: "Cold Brew",
    icon: "🧊",
    color: "text-cyan-400",
    glow: "rgba(34,211,238,0.15)",
    caffeine: 120,
    prodMin: 25,
    prodMax: 45,
    focusBoost: 25,
  },
];

const quotes = [
  "Caffeine levels nominal.",
  "Compiling thoughts into coffee...",
  "Convert coffee to code: Ready.",
  "Warning: High coffee throughput!",
  "Caffeine overflow! Code speed +50%",
  "Pure caffeine powered development.",
];

export default function DeveloperFuelCard() {
  const [selectedType, setSelectedType] = useState(coffeeTypes[0]);
  const [cups, setCups] = useState(0);
  const [productivity, setProductivity] = useState(0);
  const [caffeine, setCaffeine] = useState(0);
  const [focus, setFocus] = useState(100);
  const [isBrewing, setIsBrewing] = useState(false);
  const [quoteIndex, setQuoteIndex] = useState(0);

  // Load from localStorage on mount safely
  useEffect(() => {
    const savedData = localStorage.getItem("dev_fuel_stats");
    const todayStr = new Date().toDateString();

    if (savedData) {
      try {
        const parsed = JSON.parse(savedData);
        if (parsed.date === todayStr) {
          setCups(parsed.cups ?? 0);
          setProductivity(parsed.productivity ?? 0);
          setCaffeine(parsed.caffeine ?? 0);
          setFocus(parsed.focus ?? 100);
        } else {
          // Reset state for new day
          localStorage.setItem(
            "dev_fuel_stats",
            JSON.stringify({
              date: todayStr,
              cups: 0,
              productivity: 0,
              caffeine: 0,
              focus: 100,
            }),
          );
        }
      } catch (e) {
        console.error("Failed to parse dev fuel stats", e);
      }
    } else {
      localStorage.setItem(
        "dev_fuel_stats",
        JSON.stringify({
          date: todayStr,
          cups: 0,
          productivity: 0,
          caffeine: 0,
          focus: 100,
        }),
      );
    }
  }, []);

  const saveStats = (
    newCups: number,
    newProd: number,
    newCaffeine: number,
    newFocus: number,
  ) => {
    const todayStr = new Date().toDateString();
    localStorage.setItem(
      "dev_fuel_stats",
      JSON.stringify({
        date: todayStr,
        cups: newCups,
        productivity: newProd,
        caffeine: newCaffeine,
        focus: newFocus,
      }),
    );
  };

  const handleBrew = () => {
    if (isBrewing) return;
    setIsBrewing(true);

    setTimeout(() => {
      const nextCups = cups + 1;
      const boost =
        Math.floor(
          Math.random() * (selectedType.prodMax - selectedType.prodMin),
        ) + selectedType.prodMin;
      const nextProd = productivity + boost;
      const nextCaffeine = caffeine + selectedType.caffeine;
      const nextFocus = Math.min(100, focus + selectedType.focusBoost);

      setCups(nextCups);
      setProductivity(nextProd);
      setCaffeine(nextCaffeine);
      setFocus(nextFocus);
      setQuoteIndex((prev) => (prev + 1) % quotes.length);
      setIsBrewing(false);

      saveStats(nextCups, nextProd, nextCaffeine, nextFocus);
    }, 1200);
  };

  const handleReset = () => {
    setCups(0);
    setProductivity(0);
    setCaffeine(0);
    setFocus(100);
    saveStats(0, 0, 0, 100);
  };

  // Slowly decay focus level over time
  useEffect(() => {
    const timer = setInterval(() => {
      setFocus((prev) => {
        const nextFocus = Math.max(30, prev - 1);
        if (nextFocus !== prev) {
          const todayStr = new Date().toDateString();
          const savedData = localStorage.getItem("dev_fuel_stats");
          if (savedData) {
            try {
              const parsed = JSON.parse(savedData);
              if (parsed.date === todayStr) {
                parsed.focus = nextFocus;
                localStorage.setItem("dev_fuel_stats", JSON.stringify(parsed));
              }
            } catch {}
          }
        }
        return nextFocus;
      });
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full h-64 bg-[#18181b] border border-white/5 rounded-xl p-5 flex flex-col justify-between transition-all duration-500 hover:border-white/10 relative overflow-hidden group/fuel select-none">
      {/* Background Glow */}
      <div
        className="absolute inset-0 opacity-0 group-hover/fuel:opacity-10 transition-opacity duration-700 pointer-events-none"
        style={{
          background: `radial-gradient(circle_at_bottom_left, ${selectedType.glow} 0%, rgba(0,0,0,0) 60%)`,
        }}
      />

      {/* Header */}
      <div className="flex justify-between items-center z-10">
        <span className="text-[10px] text-zinc-400 uppercase tracking-wider font-semibold">
          Developer Fuel Station
        </span>
        <div className="flex gap-1.5">
          {coffeeTypes.map((t) => (
            <button
              key={t.id}
              onClick={() => setSelectedType(t)}
              className={`px-1.5 py-0.5 rounded text-[8px] font-semibold transition-all cursor-pointer whitespace-nowrap ${
                selectedType.id === t.id
                  ? "bg-zinc-800 text-zinc-100 border border-white/5"
                  : "text-zinc-500 hover:text-zinc-300"
              }`}
            >
              {t.name}
            </button>
          ))}
        </div>
      </div>

      {/* Center Section: Coffee Maker & Live Stats */}
      <div className="flex items-center gap-5 my-auto z-10 py-1">
        {/* Clickable Mug & Steam */}
        <div className="flex flex-col items-center gap-1.5">
          <motion.div
            onClick={handleBrew}
            whileHover={!isBrewing ? { scale: 1.06, rotate: -1 } : {}}
            whileTap={!isBrewing ? { scale: 0.95, rotate: 1 } : {}}
            className={`w-20 h-20 bg-zinc-900/60 rounded-2xl border ${
              isBrewing
                ? "border-amber-500/30"
                : "border-white/5 hover:border-white/10"
            } flex items-center justify-center cursor-pointer relative overflow-visible shadow-lg`}
          >
            {/* Steam Lines */}
            {!isBrewing && (
              <div className="absolute -top-4 flex gap-1 justify-center w-full">
                {[1, 2, 3].map((s) => (
                  <motion.div
                    key={s}
                    animate={{
                      y: [-2, -8, -2],
                      opacity: [0.1, 0.7, 0.1],
                      scaleY: [0.8, 1.2, 0.8],
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      delay: s * 0.3,
                      ease: "easeInOut",
                    }}
                    className="w-0.5 h-3 bg-amber-400/40 rounded-full"
                  />
                ))}
              </div>
            )}

            {/* Brewing Liquid Animation */}
            {isBrewing && (
              <motion.div
                className="absolute inset-x-2 bottom-2 bg-amber-800/20 rounded-xl"
                initial={{ height: "0%" }}
                animate={{ height: "80%" }}
                transition={{ duration: 1 }}
              />
            )}

            {/* Coffee Mug Icon */}
            <span
              className={`text-4xl filter drop-shadow-[0_2px_8px_rgba(245,158,11,0.15)] ${isBrewing ? "animate-bounce" : ""}`}
            >
              {selectedType.icon}
            </span>
          </motion.div>

          <span className="text-[7px] text-zinc-500 uppercase tracking-wider text-center">
            {isBrewing ? "Brewing..." : "Click to Brew"}
          </span>
        </div>

        {/* Detailed Stats Column */}
        <div className="flex-1 space-y-2">
          <div className="grid grid-cols-2 gap-2">
            <div className="bg-[#121214] p-2 rounded-lg border border-white/5">
              <span className="text-[8px] text-zinc-500 uppercase block font-medium">
                Cups Brewed
              </span>
              <span className="text-base font-bold text-zinc-100">{cups}</span>
            </div>
            <div className="bg-[#121214] p-2 rounded-lg border border-white/5">
              <span className="text-[8px] text-zinc-500 uppercase block font-medium">
                Productivity
              </span>
              <span className="text-base font-bold text-amber-500">
                +{productivity}%
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <div className="flex justify-between text-[8px] mb-0.5">
                <span className="text-zinc-500 uppercase font-medium">
                  Caffeine
                </span>
                <span className="text-zinc-400 font-semibold">
                  {caffeine}mg
                </span>
              </div>
              <div className="w-full h-1 bg-zinc-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-orange-400 rounded-full transition-all duration-500"
                  style={{ width: `${Math.min((caffeine / 600) * 100, 100)}%` }}
                />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-[8px] mb-0.5">
                <span className="text-zinc-500 uppercase font-medium">
                  Focus
                </span>
                <span className="text-zinc-400 font-semibold">{focus}%</span>
              </div>
              <div className="w-full h-1 bg-zinc-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-emerald-500 rounded-full transition-all duration-500"
                  style={{ width: `${focus}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quote Display & Status Hint */}
      <div className="flex justify-between items-center z-10 border-t border-white/5 pt-2">
        <div className="h-4 flex items-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={quoteIndex}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.15 }}
              className="text-[9px] text-zinc-400 italic"
            >
              {quotes[quoteIndex]}
            </motion.p>
          </AnimatePresence>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-[7px] text-zinc-500 font-medium">
            Multiplier:{" "}
            {selectedType.id === "coldbrew"
              ? "x1.5"
              : selectedType.id === "espresso"
                ? "x1.2"
                : "x1.0"}
          </span>
          <button
            onClick={handleReset}
            className="px-1.5 py-0.5 rounded text-[7px] text-zinc-500 hover:text-zinc-300 border border-white/5 bg-zinc-950/20 transition-all cursor-pointer"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}
