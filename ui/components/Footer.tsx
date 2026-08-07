import React, { useRef } from "react";
import Flower from "@/ui/components/Flower";
import { ArrowUp } from "lucide-react";
import SocialIcon from "../SocialIcon";
import AnimatedHeading from "./AnimatedHeading";

function Footer() {
  return (
    <div className="pt-10">
      <div className="flex items-center justify-between">
        <div className="flex">
          <h1 className="text-2xl font-bold">Manish Verma</h1>
          <div className="pt-1">
            <Flower size={10} scaleUp={true} />
          </div>
        </div>

        <div
          className="cursor-pointer bg-white/10 rounded-full p-2 border border-white/10 hover:bg-white/20 transition-all"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <ArrowUp size={16} />
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-6 md:gap-0 items-center justify-between text-center md:text-left my-20">
        <p className="text-[var(--card-text)] text-sm  font-sans">
          <span className="text-white">© 2026 Manish Verma.</span> <br />
          <span className="text-xs uppercase"> All rights reserved.</span>
        </p>
        <SocialIcon isLeft={false} isAbsolute={false} />
        <p className="text-[var(--card-text)] text-sm font-sans ">
          <span className="text-white ">
            Built with <span className="text-[var(--element-color)]">♥</span> in
            India <br />
          </span>

          <span className="text-[var(--card-text)] text-xs uppercase">
            {" "}
            Made in Next.js
          </span>
        </p>
      </div>

      <AnimatedHeading
        firstText="Thank"
        secondText="You"
        size="clamp(45px, 12vw, 200px)"
        color="var(--text-color)"
      />
    </div>
  );
}

export default Footer;
