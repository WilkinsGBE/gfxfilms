import { CTAButton, CTAOutline } from './CTA';

type Feature = string;

export function PricingCard({
  title,
  subtitle,
  price,
  features,
  highlight = false
}: {
  title: string;
  subtitle: string;
  price: string;
  features: Feature[];
  highlight?: boolean;
}) {
  return (
    <div className={`rounded-2xl gradient-border border border-white/10 p-[1px] ${highlight ? 'ring-1 ring-white/10' : ''}`}>
      <div className="rounded-2xl bg-[var(--color-surface)] h-full flex flex-col">
        <div className="p-6">
          <div className="flex items-baseline justify-between">
            <h3 className="text-xl font-semibold">{title}</h3>
            <div className="text-3xl font-bold">{price}</div>
          </div>
          <p className="text-white/70 mt-2 text-sm">{subtitle}</p>
        </div>
        <div className="px-6 pb-6 grow">
          <ul className="space-y-2 text-sm text-white/80">
            {features.map((f, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="mt-1 inline-block size-1.5 rounded-full bg-[var(--brand-blue)]" />
                <span>{f}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="p-6 pt-0 flex flex-col gap-3">
          <CTAButton className="w-full text-center justify-center font-semibold hover:scale-105 transition-transform duration-200">
            Order Now
          </CTAButton>
          <CTAOutline className="w-full text-center justify-center hover:bg-white/10 transition-colors duration-200">
            Book a Call
          </CTAOutline>
        </div>
      </div>
    </div>
  );
}

