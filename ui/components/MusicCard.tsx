import React, { useEffect, useRef, useState } from "react";
import MusicCardComp from "./MusicCardComp";

function MusicCard() {

  const [songs, setSongs] = useState<any[]>([]);
  const currentAudioRef = useRef<HTMLAudioElement | null>(null);

  const handlePlay = (audio: HTMLAudioElement) => {
    if (currentAudioRef.current && currentAudioRef.current !== audio) {
      currentAudioRef.current.pause();
      currentAudioRef.current.currentTime = 0;
    }
    currentAudioRef.current = audio;
  };

  useEffect(() => {
    getSongs().then((songs) => setSongs(songs));
  }, []);

  const musicData = [
    {
      title: "Dracula",
      artist: ["Jennie", "Tame Impala"],
      url: "https://open.spotify.com/track/5yvVYFDUpbnjcnRBgjwTzM?si=fb8f19a877c44040",
            artistAlbum: ["https://open.spotify.com/artist/250b0Wlc5Vk0CoUsaCY84M?si=8x3mGBTETcm4mGDSP4EAeA",
                "https://open.spotify.com/artist/5INjqkS1o8h1imAzPqGZBb?si=UFTt1NnBQYS8PJHs5axMzg"
            ]
    },
    {
      title: "Dealer",
      artist: ["Diljit Dosanjh"],
      url: "https://open.spotify.com/track/7k65xsOjTqONQhfpVWYAWG?si=a9b6384ca2d34c9a",
            artistAlbum: ["https://open.spotify.com/artist/2FKWNmZWDBZR4dE5KX4plR?si=X8dhR47tR1G7i26PGmEbPg"]
    },
    {
      title: "Sirra",
      artist: ["Guru Randhawa"],
      url: "https://open.spotify.com/track/5f6RgJQ5jJfWAieIBlcbvl?autoplay=true",
      artistAlbum: ["https://open.spotify.com/artist/5rQoBDKFnd1n6BkdbgVaRL"],
    },
  ];

  const getSongs = async () => {
    const songQueries = [
      "Dracula",
      "Dealer Diljit Dosanjh",
      "Sirra Guru Randhawa",
    ];

    const results = await Promise.all(
      songQueries.map(async (query) => {
        try {
          const res = await fetch(
                        `https://itunes.apple.com/search?term=${encodeURIComponent(query)}&entity=song&limit=1`
          );
          const data = await res.json();

          const song = data.results[0];

          if (!song) return null;

          return {
            name: song.trackName,
            artist: song.artistName,
            image: song.artworkUrl100.replace("100x100", "400x400"),
            preview: song.previewUrl,
          };
        } catch (err) {
          console.log("Error fetching:", query);
          return null;
        }
            })
    );

    return results.filter(Boolean); // removes nulls
  };

  console.log(songs);
  return (
        <div className='bg-[var(--card-bg)] rounded-xl p-5 font-sans'>

            <h1 className='text-lg font-bold uppercase font-[Orbitron]'>Daily Beats</h1>


      <div className="flex flex-col gap-5 mt-5">
        {songs.length > 0 ? (
          songs.map((song, index) => (
            <MusicCardComp
              key={index}
              songData={musicData[index] || {}}
              preview={song.preview || ""}
              image={song.image || ""}
              onPlay={handlePlay}
            />
          ))
        ) : (
          <p className="text-gray-400 text-sm">Loading songs...</p>
        )}
      </div>
    </div>
  );
}

export default MusicCard