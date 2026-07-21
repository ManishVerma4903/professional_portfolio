"use client";

import AnimatedHeading from "@/ui/components/AnimatedHeading";
import React, { useEffect, useState, useRef } from "react";
import SocialIcon from "./SocialIcon";
import Button from "@/ui/components/Button";
import ChatAnimationText from "@/ui/components/ChatAnimationText";
import { useInView } from "framer-motion";
import OnClickToolTip from "@/ui/components/OnClickToolTip";
import JourneyCard from "./components/JourneyCard";
import Certificate from "./components/Certificate";
import MusicCard from "./components/MusicCard";
import ImageClouser from "./components/ImageClouser";
import Tools from "./components/Tools";

function AboutSection() {
  const cardStyle = "bg-[var(--card-bg)] rounded-xl";

  const textArray = [
    "Hello 👋",
    "My name is Manish Verma",
    "I am a software engineer at Garantie",
    <>
      <OnClickToolTip text="Grab" /> my email, and get in touch ✌️
    </>,
  ];

  const experienceData = [
    {
      title: "Software Engineer",
      duration: "2025 - Now",
      company: "Garantie",
    },
  ];

  const educationData = [
    {
      title: "B.Tech (Computer Science & Engineering)",
      duration: "2021 - 2025",
      company: "Its Engineering College",
    },
    {
      title: "Senior Secondary School",
      duration: "2020 - 2021",
      company: "JayPee Vidya Mandir",
    },
    {
      title: "Secondary School",
      duration: "2019 - 2020",
      company: "JayPee Vidya Mandir",
    },
  ];

  const [visibleCount, setVisibleCount] = useState(0);

  // ✅ REF + VIEW DETECTION
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  useEffect(() => {
    let timer: NodeJS.Timeout;

    if (isInView) {
      if (visibleCount === 0) {
        // ✅ show first message instantly
        setVisibleCount(1);
      } else if (visibleCount < textArray.length) {
        timer = setTimeout(() => {
          setVisibleCount((prev) => prev + 1);
        }, 1000); //1000
      }
    } else {
      // reset when out of view
      setVisibleCount(0);
    }

    return () => clearTimeout(timer);
  }, [visibleCount, isInView]);

  return (
    <div id="about" className="">
      <AnimatedHeading
        firstText="Core"
        secondText="Identity"
        number={"02"}
        bottomtext={["Personality", "Passion", "Purpose"]}
      />

      <div className="w-full h-full flex flex-col lg:flex-row justify-between gap-10 mt-10 lg:mt-20">
        {/* Left */}
        <div className="w-full flex flex-col gap-8">
          <div className={`${cardStyle} text-2xl p-5 font-sans leading-[1.6]`}>
            <p className="mb-10">
              Software Engineer at Garantie, creating scalable digital products
              with modern technologies, clean code, and performance-driven
              architecture.
            </p>

            <div className="flex items-center justify-between">
              <SocialIcon isLeft={false} />
              <Button
                title="Download CV"
                href="/files/manish_verma_resume.pdf"
                download="manish_verma_resume.pdf"
              />
            </div>
          </div>

          {/* My Background Card */}
          <div className={`${cardStyle} p-5`}>
            <h1 className="text-white text-lg font-medium uppercase">
              My Background
            </h1>

            <div className=" text-md font-lightest font-sans flex flex-col gap-4 leading-[1.6] mt-5 text-[var(--card-text)]">
              <p>
                Growing up with a <TextHighlight text="strong curiosity" /> for
                how things work, I was naturally drawn toward{" "}
                <TextHighlight text="technology" /> from an early age. What
                started as
                <TextHighlight text="simple exploration" /> gradually turned
                into a deeper interest in{" "}
                <TextHighlight
                  text="building digital
                experiences"
                />{" "}
                that people actually <TextHighlight text="use and enjoy" />.
              </p>
              <p>
                Studying <TextHighlight text="Computer Science" /> gave me a
                strong <TextHighlight text="technical foundation" />, but I
                became equally interested in how{" "}
                <TextHighlight text="products feel" />, not just how they work.
                Inspired by <TextHighlight text="thoughtful design" /> and{" "}
                <TextHighlight text="clean engineering" />, I now focus on
                building experiences that balance{" "}
                <TextHighlight text="performance with clarity" />.
              </p>

              <p>
                Today, as a <TextHighlight text="Software Engineer" /> at{" "}
                <TextHighlight text="Garantie" />, I work on building{" "}
                <TextHighlight text="scalable web applications" /> with{" "}
                <TextHighlight text="modern technologies" />, aiming to deliver
                products that are not only <TextHighlight text="efficient" />{" "}
                but also <TextHighlight text="intuitive" /> and{" "}
                <TextHighlight text="meaningful" />.
              </p>

              <p>
                I'm driven by a simple idea: to create{" "}
                <TextHighlight text="digital products" /> that people{" "}
                <TextHighlight text="don't just use" />, but{" "}
                <TextHighlight text="remember" />.
              </p>
            </div>
          </div>

          <Tools />
        </div>

        {/* Middle */}
        <div className="w-full flex flex-col gap-8 ">
          {/* Chat Animation Text */}
          <div
            ref={ref} // ✅ attach ref here
            className={`${cardStyle} relative text-lg sm:text-2xl font-sans leading-[1.6] h-[22em] sm:h-[18em] w-full bg-cover bg-center`}
          >
            <div className="text-[14px] sm:text-[18px] absolute bottom-0 left-0 p-4 w-full">
              {textArray.slice(0, visibleCount).map((content, index) => (
                <ChatAnimationText key={index}>{content}</ChatAnimationText>
              ))}
            </div>
          </div>

          {/* Certificate */}
          <Certificate />

          {/* Music Card */}
          <MusicCard />
        </div>

        {/* Right */}
        <div className=" w-full flex flex-col gap-8">
          {/* Experience Card */}
          <JourneyCard mainTitle="Experience" data={experienceData} />
          <JourneyCard mainTitle="Education" data={educationData} />

          <ImageClouser />
        </div>
      </div>
    </div>
  );
}

const TextHighlight = ({ text }: { text: string }) => {
  return <span className="text-white">{text}</span>;
};

export default AboutSection;
