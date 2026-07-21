import React from "react";

interface LeetcodeStatsProps {
  leetcodeData: any;
}

export default function LeetcodeStats({ leetcodeData }: LeetcodeStatsProps) {
  if (!leetcodeData) {
    return (
      <div className="w-full h-56 bg-[#171717]/60 border border-white/5 rounded-xl animate-pulse p-5 flex flex-col justify-between">
        <div className="space-y-2">
          <div className="h-3 bg-white/10 rounded w-1/3"></div>
          <div className="h-6 bg-white/10 rounded w-1/2"></div>
        </div>
        <div className="space-y-3">
          <div className="h-2 bg-white/10 rounded"></div>
          <div className="h-2 bg-white/10 rounded"></div>
          <div className="h-2 bg-white/10 rounded"></div>
        </div>
      </div>
    );
  }

  const solvedStats = leetcodeData?.submitStats?.acSubmissionNum || [];
  const totalSolved =
    solvedStats.find((s: any) => s.difficulty === "All")?.count || 0;
  const easySolved =
    solvedStats.find((s: any) => s.difficulty === "Easy")?.count || 0;
  const mediumSolved =
    solvedStats.find((s: any) => s.difficulty === "Medium")?.count || 0;
  const hardSolved =
    solvedStats.find((s: any) => s.difficulty === "Hard")?.count || 0;

  return (
    <div className="w-full h-56 bg-[#171717] border border-white/5 rounded-xl p-5 flex flex-col justify-between transition-all duration-300 hover:border-white/10">
      <div>
        <div className="flex justify-between items-center mb-1">
          <span className="text-[10px] text-zinc-400 uppercase tracking-wider font-medium">
            LeetCode Stats
          </span>
          <span className="text-xs text-zinc-500">
            @{leetcodeData.username}
          </span>
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-semibold text-white">
            {totalSolved}
          </span>
          <span className="text-xs text-zinc-400">Solved</span>
        </div>
      </div>

      <div className="space-y-3">
        {/* Easy */}
        <div>
          <div className="flex justify-between text-[10px] mb-1">
            <span className="text-emerald-400 font-medium">Easy</span>
            <span className="text-zinc-300 font-medium">{easySolved}</span>
          </div>
          <div className="w-full h-1.5 bg-zinc-800/80 rounded-full overflow-hidden">
            <div
              className="h-full bg-emerald-500 rounded-full transition-all duration-1000"
              style={{
                width: `${Math.min((easySolved / (totalSolved || 1)) * 100, 100)}%`,
              }}
            ></div>
          </div>
        </div>

        {/* Medium */}
        <div>
          <div className="flex justify-between text-[10px] mb-1">
            <span className="text-amber-400 font-medium">Medium</span>
            <span className="text-zinc-300 font-medium">{mediumSolved}</span>
          </div>
          <div className="w-full h-1.5 bg-zinc-800/80 rounded-full overflow-hidden">
            <div
              className="h-full bg-amber-500 rounded-full transition-all duration-1000"
              style={{
                width: `${Math.min((mediumSolved / (totalSolved || 1)) * 100, 100)}%`,
              }}
            ></div>
          </div>
        </div>

        {/* Hard */}
        <div>
          <div className="flex justify-between text-[10px] mb-1">
            <span className="text-rose-400 font-medium">Hard</span>
            <span className="text-zinc-300 font-medium">{hardSolved}</span>
          </div>
          <div className="w-full h-1.5 bg-zinc-800/80 rounded-full overflow-hidden">
            <div
              className="h-full bg-rose-500 rounded-full transition-all duration-1000"
              style={{
                width: `${Math.min((hardSolved / (totalSolved || 1)) * 100, 100)}%`,
              }}
            ></div>
          </div>
        </div>
      </div>
    </div>
  );
}
