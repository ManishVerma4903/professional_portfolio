import React from "react";
import MirrorText from "./MirrorText";
import Flower from "./Flower";

function OutlinedText({ name }: { name: string }) {
  const text = name.split("");
  return (
    <div className="text-transparent [-webkit-text-stroke:3px_white]">
      {text.map((item, index) => (
        <span key={index}>
          {item == "s" ? (
            <MirrorText name={item} />
          ) : index == text.length - 1 ? (
            <span className="relative inline-block">
              H
              <span className="absolute left-1/2 top-5 -translate-x-1/2">
                <Flower />
              </span>
            </span>
          ) : (
            item
          )}
        </span>
      ))}
    </div>
  );
}

export default OutlinedText;
