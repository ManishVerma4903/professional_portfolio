import React from "react";
import { DownloadIcon } from "lucide-react";
interface ButtonProps {
  title: string;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  href?: string;
  download?: string | boolean;
}

function Button({ title, onClick, href, download }: ButtonProps) {
  const content = (
    <div
      onClick={onClick}
      className="rounded-full bg-[var(--bar-color)] flex items-center gap-2 px-3 py-2 cursor-pointer hover:opacity-90 transition-opacity"
    >
      <DownloadIcon className="w-4 h-4" />
      <span className="text-white text-sm">{title}</span>
    </div>
  );

  if (href) {
    return (
      <a href={href} download={download} className="inline-block text-decoration-none">
        {content}
      </a>
    );
  }

  return content;
}

export default Button;
