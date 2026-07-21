import React from "react";

function JourneyCard({
  mainTitle,
  data,
}: {
  mainTitle: string;
  data: { title: string; duration: string; company: string }[];
}) {
  return (
    <div className="bg-[var(--card-bg)] w-full rounded-xl p-5 font-sans">
      <h1 className="text-white text-lg font-medium uppercase font-[Orbitron]">
        {mainTitle}
      </h1>

      {data.map((item) => (
        <div
          key={item.title}
          className="flex items-start gap-4 sm:gap-10 mt-6 font-lightest"
        >
          {/* Duration */}
          <h2 className="text-[var(--card-text)] text-sm font-medium">
            {item.duration}
          </h2>

          {/* Company */}
          <div className="">
            <p className="text-white text-sm font-light">{item.title}</p>
            <h2 className="text-[var(--card-text)] text-sm font-medium">
              {item.company}
            </h2>
          </div>
        </div>
      ))}
    </div>
  );
}

export default JourneyCard;
