import React from "react";

function MirrorText({ name }: { name: string }) {
  return <span className="inline-block -scale-x-100">{name}</span>;
}

export default MirrorText;
