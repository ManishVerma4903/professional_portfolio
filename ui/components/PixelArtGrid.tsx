import React, { useState } from "react";

const ROWS = 10;
const COLS = 22;

export default function PixelArtGrid() {
  const [grid, setGrid] = useState<boolean[]>(Array(ROWS * COLS).fill(false));

  const togglePixel = (index: number) => {
    setGrid((prev) => {
      const next = [...prev];
      next[index] = !next[index];
      return next;
    });
  };

  const handleClear = () => {
    setGrid(Array(ROWS * COLS).fill(false));
  };

  return (
    <div className="w-full h-full bg-[#18181b] border border-white/5 rounded-xl p-4 flex flex-col justify-between overflow-hidden transition-all duration-300 hover:border-white/10 group/pixel select-none">
      {/* Header */}
      <div className="flex justify-between items-center mb-2">
        <div className="flex items-center gap-1.5">
          <span className="text-[10px] text-zinc-400 uppercase tracking-wider font-semibold">
            Pixel Canvas
          </span>
          <span className="text-[8px] text-zinc-500">Draw something!</span>
        </div>
        <button
          onClick={handleClear}
          className="px-2 py-0.5 rounded text-[8px] text-zinc-400 hover:text-white border border-white/5 hover:border-white/10 bg-zinc-900/50 hover:bg-zinc-800 transition-all cursor-pointer"
        >
          Clear
        </button>
      </div>

      {/* Grid Canvas */}
      <div className="flex-1 flex items-center justify-center py-1">
        <div
          className="grid gap-0.5 sm:gap-1.5"
          style={{
            gridTemplateColumns: `repeat(${COLS}, minmax(0, 1fr))`,
          }}
        >
          {grid.map((active, idx) => (
            <div
              key={idx}
              onClick={() => togglePixel(idx)}
              className={`w-1.5 h-1.5 min-[380px]:w-2 min-[380px]:h-2 sm:w-3 sm:h-3 md:w-3.5 md:h-3.5 rounded-sm cursor-pointer transition-all duration-150 ${
                active
                  ? "bg-violet-500 shadow-[0_0_8px_rgba(139,92,246,0.5)] border border-violet-400/20"
                  : "bg-zinc-800/40 hover:bg-zinc-700/30 border border-white/5"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Footer Hint */}
      <div className="text-[7px] text-zinc-600 uppercase tracking-widest text-center mt-1">
        Click squares to paint
      </div>
    </div>
  );
}
