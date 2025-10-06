"use client";
import { motion } from 'framer-motion';
import Link from 'next/link';
import { CTAButton, CTAOutline } from '../components/CTA';
import { LogoRow } from '../components/LogoRow';
import { VideoCard } from '../components/VideoCard';

export default function HomePage() {
  const fadeUp = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };
  const stagger = { show: { transition: { staggerChildren: 0.08 } } };

  return (
    <div className="relative">
      {/* Spotlight background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 h-[520px] w-[720px] rounded-full blur-3xl opacity-30" style={{ background: 'radial-gradient(closest-side, rgba(74,88,242,.65), rgba(124,77,255,.4), transparent 70%)' }} />
        <div className="absolute inset-0 ring-0" style={{ boxShadow: 'inset 0 0 200px rgba(0,0,0,.55)' }} />
      </div>

      {/* Hero */}
      <section className="px-6 max-w-5xl mx-auto text-center">
        <motion.div initial="hidden" animate="show" variants={stagger} className="py-14 sm:py-24">
          <motion.h1 variants={fadeUp} className="text-4xl sm:text-6xl/tight font-extrabold tracking-tight bg-[image:var(--brand-gradient)] bg-clip-text text-transparent">
            Meet the minds behind the magic.
          </motion.h1>
          <motion.p variants={fadeUp} className="mt-4 text-white/80 max-w-2xl mx-auto">
            High-performing short-form edits for creators, coaches, and brands.
          </motion.p>
          <motion.div variants={fadeUp} className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <CTAButton>Get Started</CTAButton>
            <CTAOutline href="/services">View Plans</CTAOutline>
          </motion.div>
          <motion.div variants={fadeUp}>
            <LogoRow />
          </motion.div>
        </motion.div>
      </section>

      {/* How it works */}
      <section className="px-6 max-w-5xl mx-auto">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: '-80px' }} variants={stagger} className="grid sm:grid-cols-3 gap-5">
          {[
            { t: 'Send footage', d: 'Drop your raw clips or long-form.' },
            { t: 'We craft the story', d: 'Hooks, pacing, captions, motion.' },
            { t: 'You post & grow', d: 'Upload-ready exports that perform.' }
          ].map((c) => (
            <motion.div key={c.t} variants={fadeUp} className="rounded-2xl bg-[var(--color-surface)] border border-white/10 shadow-[var(--shadow-card)] p-6 hover:shadow-[0_0_40px_rgba(0,0,0,.45)] transition-shadow">
              <h3 className="font-semibold">{c.t}</h3>
              <p className="text-white/70 mt-2 text-sm">{c.d}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Why GFX Films */}
      <section className="px-6 max-w-5xl mx-auto mt-16">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger} className="grid sm:grid-cols-2 gap-5">
          {[
            'Speed that ships',
            'On-brand captions',
            'Motion graphics built-in',
            'Hooks that retain'
          ].map((b) => (
            <motion.div key={b} variants={fadeUp} className="rounded-2xl bg-[var(--color-surface)] border border-white/10 shadow-[var(--shadow-card)] p-6">
              <h4 className="font-medium">{b}</h4>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Featured reels */}
      <section className="px-6 max-w-5xl mx-auto mt-16">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger}>
          <motion.h2 variants={fadeUp} className="text-2xl sm:text-3xl font-semibold">Featured reels</motion.h2>
          <div className="mt-6 grid sm:grid-cols-2 gap-5">
            <motion.div variants={fadeUp}>
              <VideoCard src="/reel1.mp4" alt="Featured reel 1" />
            </motion.div>
            <motion.div variants={fadeUp}>
              <VideoCard src="/reel2.mp4" alt="Featured reel 2" />
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Process timeline */}
      <section className="px-6 max-w-5xl mx-auto mt-16">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger}>
          <motion.h2 variants={fadeUp} className="text-2xl sm:text-3xl font-semibold">From raw to ready in days</motion.h2>
          <div className="mt-6 grid sm:grid-cols-4 gap-5">
            {[
              ['1','Kickoff','Share goals, brand, and examples.'],
              ['2','Ingest','We cut, caption, and design.'],
              ['3','Review','Comment, request tweaks.'],
              ['4','Deliver','Upload-ready exports + assets.']
            ].map(([n,t,d]) => (
              <motion.div key={t} variants={fadeUp} className="relative rounded-2xl p-5 border border-white/10 bg-[var(--color-surface)]">
                <div className="size-7 grid place-items-center rounded-full text-xs font-semibold bg-[image:var(--brand-gradient)] text-black/90">{n}</div>
                <div className="mt-3 font-medium">{t}</div>
                <p className="text-sm text-white/70 mt-1">{d}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Tools we use */}
      <section className="px-6 max-w-5xl mx-auto mt-16">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger}>
          <motion.h2 variants={fadeUp} className="text-2xl sm:text-3xl font-semibold">Pro tools. Pro workflows.</motion.h2>
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {['Premiere Pro','After Effects','DaVinci Resolve','CapCut','Photoshop','Illustrator','Logic Pro','FFmpeg'].map((tool) => (
              <motion.div key={tool} variants={fadeUp} className="rounded-2xl border border-white/10 gradient-border p-[1px]">
                <div className="rounded-2xl bg-[var(--color-ink)]/60 py-6 text-center text-white/80">{tool}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* CTA band */}
      <section className="px-6 max-w-5xl mx-auto mt-16">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp} className="rounded-2xl gradient-border p-[1px]">
          <div className="rounded-2xl bg-[var(--color-surface)] px-6 py-8 sm:px-10 sm:py-10 flex flex-col sm:flex-row gap-5 items-center justify-between">
            <div>
              <h3 className="text-xl sm:text-2xl font-semibold">Ready to turn ideas into high-performing clips?</h3>
              <p className="text-white/70 mt-1 text-sm">Start with a single reel or spin up a monthly cadence.</p>
            </div>
            <CTAButton href="/services">Get Started</CTAButton>
          </div>
        </motion.div>
      </section>

      {/* FAQ */}
      <section className="px-6 max-w-5xl mx-auto mt-16">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger} className="grid sm:grid-cols-2 gap-5">
          {[
            ['How fast is delivery?','Basic 1 day, Standard 2 days, Premium 3 days on average.'],
            ['What formats do you deliver?','1080x1920 vertical H.264/HEVC plus captions and source if needed.'],
            ['Do you write hooks?','Yes. We punch-up scripts and craft attention-grabbing openers.'],
            ['How do revisions work?','Comment timestamps; we turn around updates within 24–48h.']
          ].map(([q,a]) => (
            <motion.details key={q as string} variants={fadeUp} className="group rounded-2xl border border-white/10 bg-[var(--color-surface)] p-5 open:shadow-[0_0_40px_rgba(0,0,0,.45)]">
              <summary className="cursor-pointer list-none flex items-center justify-between gap-4">{q}<span className="text-white/50 group-open:rotate-45 transition">+</span></summary>
              <p className="text-white/70 mt-3 text-sm">{a}</p>
            </motion.details>
          ))}
        </motion.div>
      </section>
    </div>
  );
}

