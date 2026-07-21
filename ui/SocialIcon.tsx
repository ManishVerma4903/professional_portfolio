"use client";
import React, { useRef } from "react";
import Lottie from "lottie-react";
import TwitterAnimation from "@/public/json/twitter.json";
import GithubAnimation from "@/public/json/github.json";
import MailAnimation from "@/public/json/mail.json";
import LinkedinAnimation from "@/public/json/Linkedin.json";
import { motion, useScroll, useSpring, useTransform } from "motion/react";

const socialItems = [
  {
    key: "github",
    label: "GitHub",
    animation: GithubAnimation,
    refKey: "github",
    paddingClass: "p-1",
    url: "https://github.com/ManishVerma4903",
  },
  {
    key: "linkedin",
    label: "LinkedIn",
    animation: LinkedinAnimation,
    refKey: "linkedin",
    paddingClass: "p-1.5",
    url: "https://www.linkedin.com/in/manish-verma0122",
  },
  {
    key: "mail",
    label: "Mail",
    animation: MailAnimation,
    refKey: "mail",
    paddingClass: "p-1",
    url: "mailto:manish8006406786@gmail.com",
  },
  {
    key: "twitter",
    label: "Twitter (Sorry, X)",
    animation: TwitterAnimation,
    refKey: "twitter",
    paddingClass: "p-1",
    url: "https://x.com/ManishV63825328",
  },
] as const;

function SocialIcon({
  isLeft,
  isAbsolute = false,
}: {
  isLeft: boolean;
  isAbsolute?: boolean;
}) {
  const twitterRef = useRef<any>(null);
  const githubRef = useRef<any>(null);
  const mailRef = useRef<any>(null);
  const linkedinRef = useRef<any>(null);

  const handleEnter = () => {
    linkedinRef.current?.setDirection(1);
    linkedinRef.current?.play();
  };

  const handleLeave = () => {
    linkedinRef.current?.stop(); // stops animation
    linkedinRef.current?.goToAndStop(0, true); // reset to first frame
  };

  const containerRef = useRef(null);

  // Track global page scroll
  const { scrollYProgress: pageProgress } = useScroll();

  // Slide in from 200 to 0 at start, then back to 200 at 90% scroll
  const transformY = useTransform(
    pageProgress,
    [0, 0.1, 0.95, 1],
    [200, 0, 0, 200],
  );

  const smoothY = useSpring(transformY, {
    stiffness: 100,
    damping: 20,
  });

  return (
    <motion.div
      className={`flex gap-4 ${isLeft ? "fixed bottom-10 left-10 z-50" : ""}`}
      ref={containerRef}
      style={{ y: isAbsolute ? smoothY : undefined }}
    >
      {socialItems.map((item) => {
        const lottieRef =
          item.refKey === "twitter"
            ? twitterRef
            : item.refKey === "github"
              ? githubRef
              : item.refKey === "mail"
                ? mailRef
                : linkedinRef;

        return (
          <a
            key={item.key}
            href={item.url}
            target={item.key === "mail" ? "_self" : "_blank"}
            rel="noopener noreferrer"
            className="no-underline"
          >
            <div
              className={`group relative h-8 w-8 cursor-pointer rounded-full border border-white/20 bg-white/10 shadow-lg backdrop-blur-md transition-all duration-300 hover:bg-white/20 hover:shadow-xl ${item.paddingClass} flex items-center justify-center`}
              onMouseEnter={() => {
                if (item.refKey === "linkedin") {
                  handleEnter();
                  return;
                }
                lottieRef.current?.goToAndPlay(0, true);
              }}
              onMouseLeave={() => {
                if (item.refKey === "linkedin") {
                  handleLeave();
                  return;
                }
                lottieRef.current?.stop();
              }}
              aria-label={item.label}
            >
              <span className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/10 bg-zinc-950/95 px-3 py-1 text-[8px] font-medium tracking-wide text-white opacity-0 shadow-lg transition-all duration-300 group-hover:-translate-y-1 group-hover:opacity-100">
                {item.label}
              </span>
              <Lottie
                lottieRef={lottieRef}
                animationData={item.animation}
                loop={item.refKey === "linkedin"}
                autoplay={false}
              />
            </div>
          </a>
        );
      })}
    </motion.div>
  );
}

export default SocialIcon;
