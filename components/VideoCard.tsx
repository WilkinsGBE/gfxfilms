"use client";
import { useState } from 'react';
import { VideoModal } from './VideoModal';

export function VideoCard({ src, alt }: { src: string; alt: string }) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleClick = () => {
    setIsModalOpen(true);
  };

  return (
    <>
      <div 
        className="group rounded-2xl overflow-hidden border border-white/10 gradient-border p-[1px] cursor-pointer"
        onClick={handleClick}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleClick();
          }
        }}
        aria-label={`Play video: ${alt}`}
      >
        <div className="relative rounded-2xl overflow-hidden bg-[var(--color-surface)]">
          <video
            src={src}
            muted
            playsInline
            preload="metadata"
            className="w-full h-full object-cover aspect-video transition-transform duration-500 group-hover:scale-[1.02]"
          />
          <div className="pointer-events-none absolute inset-0 ring-0 transition-[box-shadow] duration-500 group-hover:shadow-[0_0_30px_rgba(44,180,255,.25)]" />
          <span className="absolute inset-0 m-auto size-12 rounded-full bg-black/30 backdrop-blur-sm border border-white/20 grid place-items-center transition-transform duration-200 group-hover:scale-110">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="white" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>
          </span>
        </div>
        <span className="sr-only">{alt}</span>
      </div>

      <VideoModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        src={src}
        alt={alt}
      />
    </>
  );
}

