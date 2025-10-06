"use client";
import Link from 'next/link';

export function CTAButton({ href = '/services', children, className = '' }: { href?: string; children: React.ReactNode; className?: string }) {
  return (
    <Link
      href={href}
      className={`rounded-full px-6 py-3 bg-[var(--color-ink)] text-white relative overflow-hidden before:absolute before:inset-[-2px] before:rounded-full before:bg-[image:var(--brand-gradient)] before:-z-10 p-[1px] [background:padding-box_var(--color-ink),border-box] ${className}`}
    >
      {children}
    </Link>
  );
}

export function CTAOutline({ href = '/services', children, className = '' }: { href?: string; children: React.ReactNode; className?: string }) {
  return (
    <Link href={href} className={`rounded-full px-6 py-3 border border-white/20 hover:border-white/40 ${className}`}>
      {children}
    </Link>
  );
}

export function CTAFloating() {
  return (
    <div className="fixed bottom-6 right-6 z-[60]">
      <CTAButton href="/services">Get Started</CTAButton>
    </div>
  );
}

