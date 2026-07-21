"use client";
import Image from "next/image";
import React, { useState, useEffect, useCallback } from "react";

const IMAGES = [
  "/images/my_photos/1.jpg",
  "/images/my_photos/2.jpg",
  // "/images/my_photos/3.jpg",
  "/images/my_photos/4.jpg",
  "/images/my_photos/5.jpg",
];

const SLIDE_INTERVAL = 5000;
const FADE_DURATION = 300;

function ImageClouser() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const goToSlide = useCallback((index: number) => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentIndex(index);
      setIsTransitioning(false);
    }, FADE_DURATION);
  }, [isTransitioning]);

  const nextSlide = useCallback(() => {
    goToSlide(currentIndex === IMAGES.length - 1 ? 0 : currentIndex + 1);
  }, [currentIndex, goToSlide]);

  useEffect(() => {
    const interval = setInterval(nextSlide, SLIDE_INTERVAL);
    return () => clearInterval(interval);
  }, [nextSlide]);

  return (
    <div className="w-full h-[300px] sm:h-[450px] lg:h-[600px] relative overflow-hidden rounded-lg">
      {/* All images stacked, only current one visible */}
      {IMAGES.map((src, idx) => (
        <div
          key={src}
          className="absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: idx === currentIndex && !isTransitioning ? 1 : 0,
          }}
        >
          <Image
            src={src}
            alt={`Photo ${idx + 1}`}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 100vw"
            priority={idx === 0}
            unoptimized
          />
        </div>
      ))}

      {/* Dot indicators */}
      <div className="absolute bottom-4 left-0 right-0 flex justify-center items-center gap-2 z-10 w-fit m-auto px-3 py-1.5 rounded-full bg-black/30 backdrop-blur-md border border-white/15 shadow-lg">
        {IMAGES.map((_, idx) => (
          <button
            key={idx}
            onClick={() => goToSlide(idx)}
            className={`rounded-full transition-all duration-300 cursor-pointer ${
              idx === currentIndex
                ? "w-2 h-2 bg-white scale-110"
                : "w-1.5 h-1.5 bg-white/50 hover:bg-white/70"
            }`}
            aria-label={`Go to image ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

export default ImageClouser;
