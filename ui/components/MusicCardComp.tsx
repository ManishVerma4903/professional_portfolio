import React, { useRef, useState } from "react";
import { CirclePlay, CirclePause, CirclePlus, Ellipsis, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import OnClickToolTip from "./OnClickToolTip";

interface type {
  songData: {
    title: string;
    artist: string[];
    url: string;
    artistAlbum: string[];
    image?: string;
  };
  preview?: string;
  image?: string;
  onPlay?: (audio: HTMLAudioElement) => void;
}

function MusicCardComp({ songData, preview, image, onPlay }: type) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  // Sync state when audio is paused externally (by parent stopping previous song)
  React.useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handlePause = () => setIsPlaying(false);
    audio.addEventListener("pause", handlePause);
    return () => audio.removeEventListener("pause", handlePause);
  }, []);

  const togglePlay = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      onPlay?.(audioRef.current);
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const handleEnded = () => {
    setIsPlaying(false);
  };

  return (
    <div
      key={songData.title}
      className=" bg-[#1F1F1F] p-2 rounded-xl relative select-none"
    >
      <div className="flex items-center gap-5">
        {/* Spotify icon  */}

        <a
          href={songData.url}
          target="_blank"
          rel="noopener noreferrer"
          className="w-4 h-4 invert absolute top-2 right-2 cursor-pointer"
        >
          <img src="/svg/spotify.svg" alt="spotify" />
        </a>

        {/* song Details */}
        <div className="w-16 h-16 rounded-lg  shrink-0 ">
          <img
            src={image || ""}
            alt={songData.title}
            className="w-full h-full object-cover rounded-lg"
          />
        </div>
        <div className="text-sm w-full ">
          <div className="flex flex-col items-start gap-0.5 leading-none ">
            <h1 className="font-semibold mt-">{songData.title}</h1>
            <p className="text-xs text-[var(--card-text)]">
              {songData.artist.map((item, index) => (
                <span key={index}>
                  <a
                    href={songData.artistAlbum[index]}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-[var(--card-text)] hover:underline"
                  >
                    {item}
                  </a>
                  {index < songData.artist.length - 1 && ", "}
                </span>
              ))}
            </p>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-xs text-black bg-[#BCBCBC] px-1 rounded-xs font-bold">
              Preview
            </span>

            <div className="flex items-center gap-5 ">
              <CirclePlus
                className="cursor-pointer  transition-colors"
                size={24}
                strokeWidth={1.75}
              />
              <Ellipsis
                className="cursor-pointer  transition-colors"
                size={24}
                strokeWidth={1.75}
                onClick={() => setIsOpen(true)}
              />
              {preview &&
                (isPlaying ? (
                  <CirclePause
                    className="cursor-pointer  transition-colors"
                    size={32}
                    strokeWidth={1.75}
                    onClick={togglePlay}
                  />
                ) : (
                  <CirclePlay
                    className="cursor-pointer   transition-colors"
                    size={32}
                    strokeWidth={1.75}
                    onClick={togglePlay}
                  />
                ))}
            </div>
          </div>

          {preview && (
            <audio
              ref={audioRef}
              src={preview}
              onEnded={handleEnded}
              className="hidden"
            />
          )}
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="absolute inset-0 bg-[#1F1F1F] rounded-xl p-2 flex flex-col justify-center"
          >
            <div className="w-full flex justify-end absolute top-2 right-2">
              <X
                className="cursor-pointer"
                size={20}
                onClick={() => setIsOpen(false)}
              />
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2 text-[11px] sm:text-xs text-white text-center">
              <a
                href={songData.url}
                target="_blank"
                className="cursor-pointer hover:underline"
              >
                Play on Spotify
              </a>
              <div className="hidden sm:block w-1 h-1 bg-white rounded-full"></div>
              <a
                href={songData.url}
                target="_blank"
                rel="noopener noreferrer"
                className="cursor-pointer hover:underline"
              >
                Save to Spotify
              </a>
              <div className="hidden sm:block w-1 h-1 bg-white rounded-full"></div>
              <OnClickToolTip
                text="Copy Link"
                hoverColor="var(--card-text)"
                url={songData.url}
                underline={false}
              />
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2 text-[10px] sm:text-xs text-[var(--card-text)] mt-2 text-center">
              <a
                href="https://www.spotify.com/in-en/legal/end-user-agreement/"
                target="_blank"
                rel="noopener noreferrer"
                className="cursor-pointer hover:underline"
              >
                Terms & Conditions
              </a>
              <div className="hidden sm:block w-1 h-1 bg-[var(--card-text)] rounded-full"></div>
              <a
                href="https://www.spotify.com/in-en/legal/privacy-policy/"
                target="_blank"
                rel="noopener noreferrer"
                className="cursor-pointer hover:underline"
              >
                Privacy Policy
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default MusicCardComp;
