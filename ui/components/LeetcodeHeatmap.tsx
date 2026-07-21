import React, { useState } from "react";

interface LeetcodeHeatmapProps {
  leetcodeData: any;
}

export default function LeetcodeHeatmap({
  leetcodeData,
}: LeetcodeHeatmapProps) {
  const [hoveredDay, setHoveredDay] = useState<{
    day: number;
    dateString: string;
    count: number;
  } | null>(null);

  if (!leetcodeData) {
    return (
      <div className="w-full h-48 bg-[#171717]/60 border border-white/5 rounded-xl animate-pulse p-4 flex gap-4">
        <div className="flex-1 border-r border-white/5 pr-2 py-1 flex flex-col justify-between">
          <div className="space-y-2">
            <div className="h-2 bg-white/10 rounded w-2/3"></div>
            <div className="h-4 bg-white/10 rounded w-1/2"></div>
          </div>
          <div className="space-y-2">
            <div className="h-2 bg-white/10 rounded w-2/3"></div>
            <div className="h-4 bg-white/10 rounded w-1/2"></div>
          </div>
        </div>
        <div className="flex-[2] pl-2 flex flex-col justify-between">
          <div className="h-2 bg-white/10 rounded w-1/3 mb-2"></div>
          <div className="grid grid-cols-7 gap-1">
            {Array.from({ length: 35 }).map((_, idx) => (
              <div
                key={idx}
                className="w-3.5 h-3.5 bg-white/10 rounded-sm"
              ></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const ranking = leetcodeData?.profile?.ranking;
  const streak = leetcodeData?.userCalendar?.streak || 0;
  const totalActiveDays = leetcodeData?.userCalendar?.totalActiveDays || 0;

  return (
    <div className="w-full h-48 bg-[#171717] border border-white/5 rounded-xl p-4 flex gap-4 transition-all duration-300 hover:border-white/10">
      <div className="flex-1 flex flex-col justify-between border-r border-white/5 pr-2 py-1">
        <div>
          <span className="text-[10px] text-zinc-400 uppercase tracking-wider font-medium block mb-1">
            Global Rank
          </span>
          <span className="text-sm font-semibold text-zinc-100 block">
            #{ranking ? Number(ranking).toLocaleString() : "N/A"}
          </span>
        </div>
        <div className="mt-2">
          <span className="text-[10px] text-zinc-400 uppercase tracking-wider font-medium block mb-1">
            Streak
          </span>
          <span className="text-sm font-semibold text-zinc-100 flex items-center gap-1">
            🔥 {streak}d{" "}
            <span className="text-[9px] text-zinc-400 font-normal">
              ({totalActiveDays}d total)
            </span>
          </span>
        </div>
      </div>

      <div className="flex-[2] flex flex-col justify-between pl-2">
        <div className="flex justify-between items-center mb-1">
          <span className="text-[10px] text-zinc-400 uppercase tracking-wider font-medium">
            {new Date().toLocaleDateString("en-US", {
              month: "long",
            })}{" "}
            Heatmap
          </span>
        </div>
        <div className="grid grid-cols-7 gap-1 justify-items-center">
          {["S", "M", "T", "W", "T", "F", "S"].map((day, idx) => (
            <span
              key={idx}
              className="text-[7px] text-zinc-600 font-bold w-3.5 h-3.5 flex items-center justify-center"
            >
              {day}
            </span>
          ))}
          {(() => {
            const today = new Date();
            const year = today.getFullYear();
            const month = today.getMonth();

            const startOfMonth = new Date(Date.UTC(year, month, 1));
            const endOfMonth = new Date(Date.UTC(year, month + 1, 0));
            const totalDays = endOfMonth.getUTCDate();
            const startDayOfWeek = startOfMonth.getUTCDay();

            const daysInGrid = [];
            for (let i = 0; i < startDayOfWeek; i++) {
              daysInGrid.push({ empty: true });
            }

            const submissions = (() => {
              try {
                return JSON.parse(
                  leetcodeData?.userCalendar?.submissionCalendar || "{}",
                );
              } catch {
                return {};
              }
            })();

            const getColorClass = (count: number) => {
              if (count === 0)
                return "bg-zinc-800/40 hover:bg-zinc-700/50 border border-white/5";
              if (count <= 2)
                return "bg-emerald-950/80 text-emerald-300 border border-emerald-900/30";
              if (count <= 5)
                return "bg-emerald-800/70 text-emerald-200 border border-emerald-700/30";
              if (count <= 10)
                return "bg-emerald-600/80 text-emerald-100 border border-emerald-500/30";
              return "bg-emerald-400 text-black font-semibold border border-emerald-300/30";
            };

            for (let d = 1; d <= totalDays; d++) {
              const utcMidnight = Date.UTC(year, month, d);
              const timestamp = Math.floor(utcMidnight / 1000);
              const count = submissions[timestamp.toString()] || 0;
              daysInGrid.push({
                day: d,
                count,
                empty: false,
                dateString: new Date(utcMidnight).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                }),
              });
            }

            return daysInGrid.map((cell: any, idx: number) => {
              if (cell.empty) {
                return <div key={`empty-${idx}`} className="w-3.5 h-3.5" />;
              }

              const isHovered = hoveredDay && hoveredDay.day === cell.day;

              return (
                <div
                  key={`day-${cell.day}`}
                  className="w-3.5 h-3.5 relative overflow-visible"
                  onMouseEnter={() =>
                    setHoveredDay({
                      day: cell.day,
                      dateString: cell.dateString,
                      count: cell.count,
                    })
                  }
                  onMouseLeave={() => setHoveredDay(null)}
                >
                  <div
                    className={`w-full h-full rounded-sm flex items-center justify-center text-[7px] cursor-pointer transition-all ${getColorClass(cell.count)}`}
                  />
                  {isHovered && (
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 z-30 whitespace-nowrap bg-black/95 backdrop-blur-md border border-white/10 px-1.5 py-0.5 rounded text-[8px] text-zinc-200 shadow-xl pointer-events-none">
                      <span className="font-semibold">{cell.count} solved</span>
                      <span className="text-[7px] text-zinc-400 ml-1">
                        on {cell.dateString}
                      </span>
                    </div>
                  )}
                </div>
              );
            });
          })()}
        </div>
      </div>
    </div>
  );
}
