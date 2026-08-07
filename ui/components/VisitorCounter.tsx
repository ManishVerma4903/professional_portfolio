"use client";

import React, { useEffect, useState } from "react";
import { Users, Eye } from "lucide-react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";

interface VisitorCounterProps {
  isFixed?: boolean;
}

export default function VisitorCounter({ isFixed = true }: VisitorCounterProps) {
  const [visitorCount, setVisitorCount] = useState<number | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    async function trackVisit() {
      try {
        const hasVisited = sessionStorage.getItem("portfolio_visited");

        let response;
        if (!hasVisited) {
          response = await fetch("/api/visitors", { method: "POST" });
          sessionStorage.setItem("portfolio_visited", "true");
        } else {
          response = await fetch("/api/visitors", { method: "GET" });
        }

        if (response.ok) {
          const data = await response.json();
          setVisitorCount(data.totalVisits);
        }
      } catch (error) {
        console.error("Failed to fetch visitor count:", error);
      } finally {
        setLoading(false);
      }
    }

    trackVisit();
  }, []);

  // Motion scroll animation matching SocialIcon
  const { scrollYProgress } = useScroll();
  const transformY = useTransform(scrollYProgress, [0, 0.1, 0.95, 1], [200, 0, 0, 200]);
  const smoothY = useSpring(transformY, {
    stiffness: 100,
    damping: 20,
  });

  const content = (
    <div className="group relative flex items-center gap-2.5 px-3.5 py-2 rounded-full bg-zinc-950/80 backdrop-blur-md border border-white/15 hover:border-emerald-500/40 shadow-[0_0_20px_rgba(0,0,0,0.6)] hover:shadow-[0_0_25px_rgba(16,185,129,0.15)] transition-all duration-300">
      {/* Glowing live pulse indicator */}
      <span className="relative flex h-2.5 w-2.5">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500 shadow-[0_0_8px_#10b981]"></span>
      </span>

      <Eye size={14} className="text-emerald-400/90 group-hover:text-emerald-300 transition-colors" />

      <div className="flex items-center gap-1.5 font-mono text-xs">
        <span className="text-white font-semibold tracking-wide">
          {loading || visitorCount === null ? (
            <span className="animate-pulse text-white/50">---</span>
          ) : (
            visitorCount.toLocaleString()
          )}
        </span>
        <span className="text-gray-400 text-[10px] uppercase tracking-wider font-sans">
          Visits
        </span>
      </div>
    </div>
  );

  if (isFixed) {
    return (
      <motion.div
        className="hidden sm:flex fixed bottom-10 right-10 z-50 items-center"
        style={{ y: smoothY }}
      >
        {content}
      </motion.div>
    );
  }

  return content;
}
