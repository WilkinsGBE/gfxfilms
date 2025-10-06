"use client";
import { useState } from 'react';
import { VideoCard } from '../../components/VideoCard';
import { VideoModal } from '../../components/VideoModal';

export default function PortfolioClient() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalVideo, setModalVideo] = useState({ src: '', alt: '' });

  const handleVideoClick = (src: string, alt: string) => {
    setModalVideo({ src, alt });
    setIsModalOpen(true);
  };

  return (
    <div className="px-6 max-w-6xl mx-auto">
      <header className="text-center mb-10">
        <h1 className="text-3xl sm:text-5xl/tight font-extrabold tracking-tight bg-[image:var(--brand-gradient)] bg-clip-text text-transparent">Work that performs</h1>
        <p className="text-white/70 mt-3">A quick look at recent edits.</p>
      </header>

      {/* Video grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {[1,2,3,4,5,6].map((i) => (
          <VideoCard key={i} src={`/reel${(i%3)+1}.mp4`} alt={`Portfolio reel ${i}`} />
        ))}
      </div>

      {/* Before / After */}
      <section className="mt-12 grid md:grid-cols-2 gap-5">
        <div 
          className="rounded-2xl overflow-hidden border border-white/10 bg-[var(--color-surface)] cursor-pointer group"
          onClick={() => handleVideoClick('/reel1.mp4', 'Before - Raw footage')}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleVideoClick('/reel1.mp4', 'Before - Raw footage');
            }
          }}
          aria-label="Play video: Before - Raw footage"
        >
          <div className="relative">
            <video src="/reel1.mp4" className="w-full aspect-video" muted playsInline autoPlay loop />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-200 flex items-center justify-center">
              <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                <span className="size-12 rounded-full bg-black/30 backdrop-blur-sm border border-white/20 grid place-items-center">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="white" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>
                </span>
              </div>
            </div>
          </div>
          <div className="p-3 text-sm text-white/70">Before</div>
        </div>
        <div 
          className="rounded-2xl overflow-hidden border border-white/10 bg-[var(--color-surface)] cursor-pointer group"
          onClick={() => handleVideoClick('/reel2.mp4', 'After - Edited footage')}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleVideoClick('/reel2.mp4', 'After - Edited footage');
            }
          }}
          aria-label="Play video: After - Edited footage"
        >
          <div className="relative">
            <video src="/reel2.mp4" className="w-full aspect-video" muted playsInline autoPlay loop />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-200 flex items-center justify-center">
              <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                <span className="size-12 rounded-full bg-black/30 backdrop-blur-sm border border-white/20 grid place-items-center">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="white" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>
                </span>
              </div>
            </div>
          </div>
          <div className="p-3 text-sm text-white/70">After</div>
        </div>
      </section>

      {/* Stats band */}
      <section className="mt-12 grid grid-cols-3 text-center rounded-2xl border border-white/10 bg-[var(--color-surface)]">
        {[
          ['500+','videos edited'],
          ['2M+','views'],
          ['4.9⭐','avg.']
        ].map(([n,l]) => (
          <div key={n} className="p-6">
            <div className="text-2xl font-bold">{n}</div>
            <div className="text-white/70 text-sm">{l}</div>
          </div>
        ))}
      </section>

      {/* Testimonials */}
      <section className="mt-12">
        <div className="grid md:grid-cols-3 gap-5">
          {['Absolutely nailed the pacing.', 'Captions are crisp and on-brand.', 'Turnaround was lightning fast.'].map((q, i) => (
            <div key={i} className="rounded-2xl backdrop-blur-md bg-white/5 border border-white/10 p-6">
              <p className="text-white/85">"{q}"</p>
              <p className="text-white/60 mt-3 text-sm">— Client {i+1}</p>
            </div>
          ))}
        </div>
      </section>

      <VideoModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        src={modalVideo.src}
        alt={modalVideo.alt}
      />
    </div>
  );
}

