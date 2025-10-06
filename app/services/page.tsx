import type { Metadata } from 'next';
import { PricingCard } from '../../components/PricingCard';
import { CTAButton, CTAOutline, CTAFloating } from '../../components/CTA';

export const metadata: Metadata = {
  title: 'Services — GFX Films',
  description: 'Plans designed for performance-focused short-form content.'
};

export default function ServicesPage() {
  return (
    <>
      <div className="px-6 max-w-5xl mx-auto">
      <header className="text-center mb-10">
        <h1 className="text-3xl sm:text-5xl/tight font-extrabold tracking-tight bg-[image:var(--brand-gradient)] bg-clip-text text-transparent">Plans that scale with you</h1>
        <p className="text-white/70 mt-3">Choose what fits your current stage. Upgrade anytime.</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <CTAButton className="px-8 py-4 text-lg font-semibold hover:scale-105 transition-transform duration-200">
            Start Your Project
          </CTAButton>
          <CTAOutline className="px-8 py-4 text-lg hover:bg-white/10 transition-colors duration-200">
            View Portfolio
          </CTAOutline>
        </div>
      </header>

      <div className="grid md:grid-cols-3 gap-5">
        <PricingCard
          title="Basic — Quick Cut"
          subtitle="Up to 30 sec. clean cuts & minor tweaks (no motion graphics)."
          price="$10"
          features={[
            '✓ 1-day delivery',
            '✓ Up to 1 min runtime'
          ]}
        />

        <PricingCard
          title="Standard — Viral Pro"
          subtitle="60 sec. premium edit with advanced visual effects, motion graphics & captions."
          price="$70"
          highlight
          features={[
            '✓ 2-day delivery',
            '✓ Color grading',
            '✓ Sound design & mixing',
            '✓ Captions',
            '✓ 2 revisions'
          ]}
        />

        <PricingCard
          title="Premium — Creator Boost"
          subtitle="60–90 sec. dynamic edit with motion graphics, captions & performance focus."
          price="$100"
          features={[
            '✓ 3-day delivery',
            '✓ Motion graphics',
            '✓ Sound mix',
            '✓ Subtitles',
            '✓ 4 revisions'
          ]}
        />
      </div>

      {/* Middle CTA Section */}
      <section className="mt-12 mb-8">
        <div className="rounded-2xl gradient-border p-[1px]">
          <div className="rounded-2xl bg-[var(--color-surface)] px-6 py-8 sm:px-10 sm:py-10 text-center">
            <h2 className="text-xl sm:text-2xl font-semibold mb-3">Ready to create viral content?</h2>
            <p className="text-white/70 mb-6 max-w-2xl mx-auto">
              Join hundreds of creators who trust GFX Films to transform their raw footage into high-performing short-form content.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <CTAButton className="px-8 py-4 text-lg font-semibold hover:scale-105 transition-transform duration-200">
                Choose Your Plan
              </CTAButton>
              <CTAOutline className="px-8 py-4 text-lg hover:bg-white/10 transition-colors duration-200">
                Schedule Consultation
              </CTAOutline>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-semibold mb-4">What’s included</h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 text-sm text-white/75">
          {[
            'Script punch-ups',
            'Hook crafting',
            'On-screen captions',
            'Motion graphics',
            'Color grading',
            'Sound design',
            'Aspect ratios for platforms',
            'Export presets',
            'Thumbnail suggestions'
          ].map((item) => (
            <div key={item} className="flex items-center gap-2">
              <span className="inline-block size-1.5 rounded-full bg-[var(--brand-teal)]" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA Section */}
      <section className="mt-16 mb-8">
        <div className="rounded-2xl gradient-border p-[1px]">
          <div className="rounded-2xl bg-[var(--color-surface)] px-6 py-12 sm:px-10 sm:py-16 text-center">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4 bg-[image:var(--brand-gradient)] bg-clip-text text-transparent">
              Don't let your content get lost in the noise
            </h2>
            <p className="text-white/70 mb-8 max-w-2xl mx-auto text-lg">
              Every second counts in short-form content. Let our expert editors craft videos that stop the scroll and drive engagement.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 mb-6">
              <CTAButton className="px-10 py-5 text-xl font-bold hover:scale-105 transition-transform duration-200">
                Get Started Today
              </CTAButton>
              <CTAOutline className="px-10 py-5 text-xl hover:bg-white/10 transition-colors duration-200">
                See Our Work
              </CTAOutline>
            </div>
            <p className="text-white/50 text-sm">
              ⚡ Fast turnaround • 🎯 Performance-focused • ✨ Professional quality
            </p>
          </div>
        </div>
      </section>
      </div>
      <CTAFloating />
    </>
  );
}

