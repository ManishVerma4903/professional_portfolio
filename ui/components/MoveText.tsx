import React from "react";
import { motion, useScroll, useTransform, useSpring } from "motion/react";
import OutlinedText from "./OutlinedText";
interface type {
  name: string;
  outlinedText?: string;
  range?: [number, number];
  transformRange?: [number, number];
}
function MoveText({
  name,
  outlinedText,
  range = [0, 200],
  transformRange = [0, -200],
}: type) {
  const { scrollY } = useScroll();
  const transformY = useTransform(scrollY, range, transformRange);
  const smoothY = useSpring(transformY, {
    stiffness: 500,
    damping: 40,
  });
  const parts = outlinedText ? name.split(outlinedText) : [name];

  return (
    <div className="overflow-y-hidden">
      <motion.h1 className="z-0 flex gap-10 will-change-transform" style={{ y: smoothY }}>
        {parts[0]}
        {outlinedText && <OutlinedText name={outlinedText} />}
      </motion.h1>
    </div>
  );
}

export default MoveText;
