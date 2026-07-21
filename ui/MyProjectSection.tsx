"use client";
import AnimatedHeading from "@/ui/components/AnimatedHeading";
import React, { useState, useRef } from "react";
import Product from "./Product";
import { motion, useScroll, useTransform, useSpring } from "motion/react";

const products = [
  {
    title: "CodePrism.AI",
    description:
      "An AI-powered code review platform that provides instant feedback, suggests code improvements, and lets developers review, refine, and manage their code history through an intuitive web interface.",
    live: true,
    case: false,
    url: "https://code-prism-frontend.vercel.app/",
    tags: ["AI", "Next.js", "TypeScript"],
    number: "01",
    image: "/images/codePrism.png",
  },
];

function MyProjectSection() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const bgY = useSpring(useTransform(scrollYProgress, [0, 1], ["0%", "30%"]), {
    stiffness: 60,
    damping: 25,
  });

  return (
    <div
      ref={sectionRef}
      className="flex flex-col justify-center mb-20 relative"
    >
      {/* Ambient glow background */}
      <motion.div
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full opacity-[0.03]"
        style={{
          background:
            "radial-gradient(circle, var(--element-color) 0%, transparent 70%)",
          y: bgY,
        }}
      />

      <div className="px-4 sm:px-10 mb-10">
        <AnimatedHeading
          firstText="My"
          secondText="Projects"
          number={"01"}
          bottomtext={["Projects", "Concepts", "Experiments"]}
        />
      </div>

      <div className="mt-10 sm:mt-20 flex flex-col gap-6 sm:gap-8 px-4 sm:px-10">
        {products.map((item, index) => (
          <Product key={index} pro={item} count={index} />
        ))}
      </div>
    </div>
  );
}

export default MyProjectSection;
