import React from "react";
import MovingBar from "./MovingBar";

function MotionLineBg() {
  return (
    <div className="w-1/2 h-[71%] flex items-center justify-between opacity-30 absolute top-[10%] -z-10">
      {[...Array(5)].map((_, i) => (
        <MovingBar key={i} delay={i} />
      ))}
    </div>
  );
}

export default MotionLineBg;
