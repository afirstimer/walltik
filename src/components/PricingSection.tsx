'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://dashboard.walltik.com';

const plans = [
  {
    name: 'Starter',
    tagline: 'Built for testing products & getting started',
    monthlyPrice: 19.9,
    annualPrice: 14.9,
    savings: 84,
    popular: false,
    features: [
      'Multi-Source Importer (Amazon & eBay)',
      'Product & Draft Manager',
      'Price & Stock Monitor',
      'Product Research Tool',
    ],
  },
  {
    name: 'Advanced',
    tagline: 'Built for scaling TikTok Shop US stores',
    monthlyPrice: 39.9,
    annualPrice: 29.9,
    savings: 120,
    popular: true,
    features: [
      'Everything in Starter (higher operational capacity)',
      'AI SmartEdit',
      'Automated Fulfillment & Tracking Update',
      'Sourcing Product Agent Service',
      'Priority Support & Advanced Analytics',
    ],
  },
  {
    name: 'Master',
    tagline: 'Built for high-volume sellers, multi-store teams & agencies',
    monthlyPrice: 59.9,
    annualPrice: 49.9,
    savings: 180,
    popular: false,
    features: [
      'Everything in Advanced (top standard tier scale)',
      'Dedicated Account Manager',
      'API Access & Custom Integrations',
      'White Label Solution',
    ],
  },
];

function formatPrice(value: number) {
  return Number.isInteger(value) ? value.toFixed(0) : value.toFixed(1);
}

export default function PricingSection() {
  const [isAnnual, setIsAnnual] = useState(true);

  const goToApp = () => {
    window.location.href = APP_URL;
  };

  return (
    <section id="pricing" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="text-3xl font-semibold tracking-[-0.03em] text-wt-ink sm:text-4xl">
            Pricing built for TikTok Shop US scale
          </h2>
          <p className="mt-4 text-base text-wt-muted sm:text-lg">
            Source from Amazon &amp; eBay, protect margins, and automate fulfillment from{' '}
            <span className="font-medium text-wt-ink">dashboard.walltik.com</span>. Start with a 14-day trial for $1.
          </p>

          <div className="mt-8 inline-flex rounded-full border border-black/[0.06] bg-wt-surface p-1" role="group" aria-label="Billing period">
            <button
              type="button"
              onClick={() => setIsAnnual(true)}
              aria-pressed={isAnnual}
              className={`rounded-full px-5 py-2 text-[13px] font-medium transition-all ${
                isAnnual
                  ? 'bg-white text-wt-ink shadow-wt-sm'
                  : 'text-wt-muted hover:text-wt-ink'
              }`}
            >
              Annual
              <span className="ml-1.5 text-wt-emerald tabular-nums">Save 25%</span>
            </button>
            <button
              type="button"
              onClick={() => setIsAnnual(false)}
              aria-pressed={!isAnnual}
              className={`rounded-full px-5 py-2 text-[13px] font-medium transition-all ${
                !isAnnual
                  ? 'bg-white text-wt-ink shadow-wt-sm'
                  : 'text-wt-muted hover:text-wt-ink'
              }`}
            >
              Monthly
            </button>
          </div>
        </div>

        <div className="mb-6 grid gap-5 md:grid-cols-3">
          {plans.map((plan) => {
            const price = isAnnual ? plan.annualPrice : plan.monthlyPrice;

            return (
              <div
                key={plan.name}
                className={`relative flex flex-col rounded-3xl border p-6 sm:p-8 ${
                  plan.popular
                    ? 'border-wt-indigo bg-white shadow-wt ring-1 ring-wt-indigo/20'
                    : 'border-black/[0.06] bg-wt-surface shadow-wt-sm'
                }`}
              >
                {plan.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-wt-indigo px-3 py-1 text-[11px] font-semibold text-white">
                    Most Popular
                  </span>
                )}

                <div className="mb-6">
                  <h3 className="text-xl font-semibold tracking-[-0.02em] text-wt-ink">
                    {plan.name}
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-wt-muted-2">{plan.tagline}</p>

                  <div className="mt-5 flex items-baseline gap-1">
                    <span className="text-4xl font-semibold tracking-[-0.03em] text-wt-ink tabular-nums">
                      ${formatPrice(price)}
                    </span>
                    <span className="text-[14px] text-wt-muted">/mo</span>
                  </div>

                  {isAnnual ? (
                    <p className="mt-2 text-[13px] text-wt-muted">
                      Billed annually —{' '}
                      <span className="font-medium text-wt-emerald tabular-nums">Save ${plan.savings}</span>
                    </p>
                  ) : (
                    <p className="mt-2 text-[13px] text-wt-muted">Billed monthly</p>
                  )}
                </div>

                <Button
                  className={`mb-6 h-11 w-full rounded-full text-[14px] font-medium transition-all ${
                    plan.popular
                      ? 'bg-black text-white shadow-wt-sm hover:-translate-y-0.5 hover:bg-black hover:shadow-wt-lift'
                      : 'border border-wt-border bg-white text-wt-ink hover:bg-white hover:shadow-wt-sm'
                  }`}
                  variant={plan.popular ? 'default' : 'outline'}
                  onClick={goToApp}
                >
                  Start 14-Day Free Trial — $1
                </Button>

                <ul className="flex-1 space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-wt-emerald" strokeWidth={2.5} />
                      <span className="text-[14px] leading-snug text-wt-muted">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="flex flex-col items-start justify-between gap-4 rounded-3xl border border-dashed border-wt-border bg-wt-surface px-6 py-5 sm:flex-row sm:items-center sm:px-8">
          <div>
            <h3 className="text-lg font-semibold tracking-[-0.02em] text-wt-ink">Need more?</h3>
            <p className="mt-1 text-[14px] text-wt-muted">
              Custom solutions for high-volume and enterprise TikTok Shop US operations.
            </p>
          </div>
          <Button
            variant="outline"
            className="h-11 shrink-0 rounded-full border-wt-border bg-white px-6 text-[14px] font-medium text-wt-ink hover:bg-white hover:shadow-wt-sm"
            asChild
          >
            <a href="/contact-us">Choose package</a>
          </Button>
        </div>
      </div>
    </section>
  );
}
