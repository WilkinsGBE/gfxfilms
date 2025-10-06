"use client";
import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useRef } from 'react';

export function Header() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let last = window.scrollY;
    const el = ref.current;
    if (!el) return;
    const onScroll = () => {
      const curr = window.scrollY;
      const down = curr > last && curr > 24;
      el.classList.toggle('-translate-y-24', down);
      last = curr;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      ref={ref}
      className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[min(1100px,92vw)] rounded-full backdrop-blur-md bg-white/5 border border-white/10 shadow-md shadow-blue-500/10 transition-transform duration-300"
    >
      <div className="flex items-center gap-4 px-4 py-2">
        <Link href="/" className="flex items-center gap-2">
          <Image src="/logos/logo.webp" alt="GFX Films" width={28} height={28} className="rounded-sm" />
          <span className="text-white/90 font-semibold tracking-wide">GFX FILMS</span>
        </Link>

        <nav className="mx-auto">
          <ul className="flex items-center gap-6 text-sm text-white/80">
            <li><Link href="/" className="hover:text-white">Home</Link></li>
            <li><Link href="/services" className="hover:text-white">Services</Link></li>
            <li><Link href="/portfolio" className="hover:text-white">Portfolio</Link></li>
          </ul>
        </nav>

        <Link
          href="/services"
          className="relative rounded-full bg-[var(--color-ink)] text-white px-5 py-2.5 overflow-hidden p-[1px] [background:padding-box_var(--color-ink),border-box] before:absolute before:inset-[-2px] before:rounded-full before:bg-[image:var(--brand-gradient)] before:-z-10"
        >
          Book a Call
        </Link>
      </div>
    </div>
  );
}

