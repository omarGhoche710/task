"use client";

import { Pause, Play } from 'lucide-react';
import React, { useRef, useState } from 'react'

const HeroVideo = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlayed, setIsPlayed] = useState(false);

  const handleClick = () => {
    if (isPlayed) {
      pause();
      setIsPlayed(false);
    } else {
      play();
      setIsPlayed(true);
    }
  }

  return (
    <div className="group sticky top-0 z-40 aspect-video w-full bg-black lg:relative">
      <video
        ref={videoRef}
        controls
        poster="/images/video-cover.jpg"
        className="h-full w-full object-contain overflow-clip overflow-clip-margin-content"
        onPlay={() => setIsPlayed(true)}
        onPause={() => setIsPlayed(false)}
      > 
        <source src="/videos/demo.mp4" type="video/mp4" />
      </video>

      <button
        onClick={handleClick}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-20 w-20 items-center justify-center rounded-full bg-white shadow-lg transition opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 hover:scale-110 z-10"
      >
        {
          isPlayed 
          ? <Pause className="h-8 w-8 fill-brand-red! text-brand-red! ml-1" />
          : <Play className="h-8 w-8 fill-brand-red! text-brand-red! ml-1" />
        }  
      </button>
    </div>
  );

  function play() {
    videoRef.current?.play();
  }

  function pause() {
    videoRef.current?.pause();
  }
}

export default HeroVideo