"use client";
import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "motion/react";
import { ExternalLink, ArrowUpRight } from "lucide-react";

interface ProductProps {
  pro: {
    title: string;
    description: string;
    live: boolean;
    case: boolean;
    url: string;
    tags?: string[];
    number?: string;
    videoSrc?: string;
    image?: string;
  };
  count: number;
}

function Product({ pro, count }: ProductProps) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const cardY = useSpring(
    useTransform(scrollYProgress, [0, 0.5], [60, 0]),
    { stiffness: 80, damping: 20, mass: 0.3 }
  );
  const cardOpacity = useSpring(
    useTransform(scrollYProgress, [0, 0.3], [0, 1]),
    { stiffness: 80, damping: 20, mass: 0.3 }
  );

  const hasMedia = pro.videoSrc || pro.image;

  return (
    <motion.div
      ref={ref}
      style={{ y: cardY, opacity: cardOpacity }}
      className="group relative w-full rounded-2xl bg-[#111113] border border-white/[0.04] overflow-hidden transition-colors duration-500 hover:border-white/[0.08]"
    >
      {/* Subtle gradient overlay on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

      {/* Number watermark */}
      <div className="absolute top-4 right-6 sm:top-6 sm:right-10 text-[80px] sm:text-[120px] lg:text-[160px] font-bold text-white/[0.02] leading-none select-none pointer-events-none group-hover:text-white/[0.04] transition-colors duration-700">
        {pro.number}
      </div>

      <div className="relative flex flex-col lg:flex-row gap-6 lg:gap-10 p-5 sm:p-8 lg:p-10">
        {/* Media Preview — video takes priority, falls back to image */}
        {hasMedia && (
          <div className="w-full lg:w-[45%] xl:w-[40%] flex-shrink-0 rounded-xl overflow-hidden border border-white/[0.06] bg-black/40 group-hover:border-white/[0.1] transition-all duration-500">
            <div className="relative overflow-hidden">
              {pro.videoSrc ? (
                <video
                  className="w-full h-auto aspect-video object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  muted
                  loop
                  autoPlay
                  playsInline
                  src={pro.videoSrc}
                />
              ) : (
                <img
                  className="w-full h-auto aspect-video object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  src={pro.image}
                  alt={pro.title}
                  loading="lazy"
                />
              )}
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            </div>
          </div>
        )}

        {/* Content */}
        <div className="flex flex-col justify-between flex-1 gap-6 min-h-[200px]">
          <div className="flex flex-col gap-4">
            {/* Tags */}
            {pro.tags && pro.tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {pro.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 text-[10px] sm:text-xs uppercase tracking-[0.15em] rounded-full border border-white/[0.06] bg-white/[0.03] text-zinc-400 font-medium transition-all duration-300 group-hover:border-white/[0.1] group-hover:text-zinc-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}

            {/* Title */}
            <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-white tracking-tight leading-[1.1]">
              {pro.title}
              <span className="inline-block ml-2 text-[var(--element-color)] opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500">
                .
              </span>
            </h2>

            {/* Description */}
            <p className="text-sm sm:text-base text-zinc-500 leading-[1.7] max-w-lg font-sans group-hover:text-zinc-400 transition-colors duration-500">
              {pro.description}
            </p>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4">
            {pro.live && pro.url && (
              <a
                href={pro.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/[0.05] border border-white/[0.08] text-white text-xs sm:text-sm font-medium tracking-wide uppercase transition-all duration-300 hover:bg-[var(--element-color)] hover:border-[var(--element-color)] hover:shadow-[0_0_30px_rgba(255,27,106,0.15)] group/btn"
              >
                <ExternalLink className="w-3.5 h-3.5 transition-transform duration-300 group-hover/btn:rotate-12" />
                Visit Live
              </a>
            )}
            
          </div>
        </div>
      </div>

      {/* Bottom accent line */}
      <div className="h-[1px] w-0 group-hover:w-full bg-gradient-to-r from-transparent via-[var(--element-color)]/30 to-transparent transition-all duration-700" />
    </motion.div>
  );
}

export default Product;
