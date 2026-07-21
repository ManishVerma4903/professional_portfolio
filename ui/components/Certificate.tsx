import React from "react";
import { ArrowRightIcon } from "lucide-react";

function Certificate() {
  const hobbiesAndInterests = [
    {
      title: "Sketching",
      description: "Refines perception ",
      icon: "🎨",
    },
    {
      title: "Photography",
      description: "Observing details and composition",
      icon: "📸",
    },
    {
      title: "Gaming",
      description: "Improves problem-solving ",
      icon: "🎮",
    },
  ];
  return (
    <div className="bg-[var(--card-bg)] rounded-xl p-5 font-sans">
      <h1 className="text-white text-lg font-medium uppercase font-[Orbitron]">
        Craft & Curiosity{" "}
      </h1>

      <div className="flex items-start gap-5 mt-5">
        <h1 className="flex-1 ">Hobbies & Interests</h1>
        <div className="flex flex-col gap-5 flex-3">
          {hobbiesAndInterests.map((item) => (
            <div
              key={item.title}
              className="flex gap-5 items-center text-sm font-lightest leading-none"
            >
              {/* icon  */}
              <div className="w-12 h-12 bg-[#2F2F2F] rounded-lg flex items-center justify-center text-2xl">
                {item.icon}
              </div>
              <div className="flex flex-col items-start gap-1">
                <div className="flex gap-2 items-center cursor-pointer group hover:text-[var(--element-color)] transition-all duration-300 ">
                  <h1 className="group-hover:underline  transition-all duration-300">
                    {item.title}
                  </h1>
                  <ArrowRightIcon
                    width={16}
                    height={16}
                    className="-rotate-30 group-hover:-rotate-0 transition-all duration-300"
                  />
                </div>
                <p className="text-xs text-[var(--card-text)]">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Certificate;
