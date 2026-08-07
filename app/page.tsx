"use client";
import React, { useEffect } from "react";
import { motion } from "motion/react";
import LoadingPage from "@/ui/loadingPage";
import Navbar from "@/ui/Navbar";
import HersoSection from "@/ui/HersoSection";
import WorkSection from "@/ui/WorkSection";
import MyProjectSection from "@/ui/MyProjectSection";
import LeftNav from "@/ui/LeftNav";
import AboutSection from "@/ui/AboutSection";
import ContactSection from "@/ui/ContactSection";
import SocialIcon from "@/ui/SocialIcon";
import Footer from "@/ui/components/Footer";
import VisitorCounter from "@/ui/components/VisitorCounter";

function page() {
  useEffect(() => {
    // Disable browser scroll restoration
    if ("scrollRestoration" in history) {
      history.scrollRestoration = "manual";
    }
    window.scrollTo(0, 0);
  }, []);

  const [leetcodeInfo, setLeetcodeInfo] = React.useState<any>(null);

  const leetcodeData = async () => {
    try {
      const response = await fetch("/api/leetcode", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: "ManishVerma4903",
        }),
      });

      const data = await response.json();
      console.log(data);
      if (data && data.data && data.data.matchedUser) {
        setLeetcodeInfo(data.data.matchedUser);
      }
      return data;
    } catch (error) {
      console.error("Error fetching LeetCode data:", error);
    }
  };
  useEffect(() => {
    leetcodeData();
  }, []);

  return (
    <div className="relative w-full px-4 sm:px-8 md:px-12 py-5 overflow-x-hidden">
      <LoadingPage />
      <LeftNav />
      <div className="hidden md:block">
        <SocialIcon isLeft={true} isAbsolute={true} />
        <VisitorCounter isFixed={true} />
      </div>
      <section id="home">
        <HersoSection />
      </section>
      {/* <div className="h-screen w-creen bg-red-200"></div> */}
      <section id="work">
        <WorkSection leetcodeData={leetcodeInfo} />
      </section>
      <section id="projects">
        <MyProjectSection />
      </section>
      <section id="about">
        <AboutSection />
      </section>
      <section id="contact">
        <ContactSection />
      </section>
      <section id="footer">
        <Footer />
      </section>
    </div>
  );
}

export default page;
