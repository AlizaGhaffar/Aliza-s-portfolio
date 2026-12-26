"use client";

import React, { useState } from 'react';
import { PlayIcon } from './Icons';

interface YouTubeEmbedProps {
  id: string;
  title: string;
  /** YouTube Shorts are portrait. */
  vertical?: boolean;
}

// Shows only a lightweight thumbnail until clicked, so YouTube's player scripts
// are not downloaded for visitors who never play the video.
const YouTubeEmbed: React.FC<YouTubeEmbedProps> = ({ id, title, vertical = false }) => {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div
      className={`group/video relative w-full overflow-hidden rounded-2xl border border-line bg-surface-2 ${
        vertical ? 'aspect-[9/16] max-w-[22rem]' : 'aspect-video'
      }`}
    >
      {isPlaying ? (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setIsPlaying(true)}
          aria-label={`Play video: ${title}`}
          className="absolute inset-0 h-full w-full"
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- already a small, optimized YouTube thumbnail */}
          <img
            src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
            alt=""
            width={480}
            height={360}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover opacity-85 transition-opacity duration-base group-hover/video:opacity-100"
          />
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-accent text-bg transition-transform duration-base group-hover/video:scale-105">
              <PlayIcon className="ml-1 h-6 w-6" />
            </span>
          </span>
        </button>
      )}
    </div>
  );
};

export default YouTubeEmbed;
