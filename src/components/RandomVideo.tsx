'use client';
import { useState, useEffect } from 'react';

const videoIds = [
  "9INh9TTPH98",
  "YM2vl4MjDIg",
  "aOgyhUIDrgg",
  "liZZcCJg8fY",
  "PkiHJd87SOI",
  "ptLc-TtjAKc"
];

export default function RandomVideo() {
  const [videoId, setVideoId] = useState("");

  useEffect(() => {
    setVideoId(videoIds[Math.floor(Math.random() * videoIds.length)]);
  }, []);

  if (!videoId) return <div className="w-full aspect-video bg-gradient-to-br from-fuchsia-500 via-purple-500 to-indigo-600 animate-pulse" />;

  return (
    <iframe
      src={`https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1`}
      title="Ajath Learn Featured Video"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowFullScreen
      className="w-full aspect-video"
    />
  );
}
