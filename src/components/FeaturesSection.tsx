import { Button } from '@/components/ui/button';
import { BarChart3, Lock, Sparkles, Zap } from 'lucide-react';

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://dashboard.walltik.com';

type Feature = {
  title: string;
  description: string;
  image: string;
  badge: string;
};

type FeatureSectionProps = {
  features?: Feature[];
};

export default function FeaturesSection({ features }: FeatureSectionProps) {
  if (features && features.length > 0) {
    return <FeatureRows features={features} />;
  }

  return <FeatureBento />;
}

function FeatureBento() {
  return (
    <section id="features" className="bg-wt-surface py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-2xl text-center sm:mb-16">
          <h2 className="text-3xl font-semibold tracking-[-0.03em] text-wt-ink sm:text-4xl">
            Source. Protect. Fulfill. Scale.
          </h2>
          <p className="mt-4 text-base text-wt-muted sm:text-lg">
            WallTik automates TikTok Shop US dropshipping—from Amazon &amp; eBay import to tracking updates—in one workspace.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-6 lg:gap-5">
          <article className="group relative overflow-hidden rounded-3xl border border-black/[0.06] bg-white p-6 shadow-wt-sm transition-shadow hover:shadow-wt md:col-span-2 lg:col-span-3 lg:p-8">
            <div className="mb-6 flex items-center gap-2">
              <img src="/amazon-icon.svg" alt="" className="h-7 w-7 opacity-80" />
              <span className="text-wt-muted-2">→</span>
              <img src="/ebay-icon.svg" alt="" className="h-7 w-7 opacity-80" />
              <span className="text-wt-muted-2">→</span>
              <img src="/TikTok-Shop.svg" alt="" className="h-7 w-7" />
            </div>
            <h3 className="text-xl font-semibold tracking-[-0.02em] text-wt-ink">
              1-Click Multi-Source Import
            </h3>
            <p className="mt-3 max-w-md text-[15px] leading-relaxed text-wt-muted">
              1-click multi-source import from Amazon &amp; eBay into your TikTok Shop catalog on
              dashboard.walltik.com—titles, media, variants, and pricing mapped cleanly.
            </p>
            <div className="mt-8 rounded-2xl border border-black/[0.06] bg-wt-surface p-4">
              <div className="flex items-center justify-between text-[12px]">
                <span className="font-medium text-wt-ink">Import queue</span>
                <span className="rounded-full bg-emerald-50 px-2 py-0.5 font-medium text-wt-emerald tabular-nums">
                  Ready
                </span>
              </div>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-black/[0.06]">
                <div className="h-full w-[86%] rounded-full bg-wt-indigo" />
              </div>
            </div>
          </article>

          <article className="rounded-3xl border border-black/[0.06] bg-white p-6 shadow-wt-sm transition-shadow hover:shadow-wt md:col-span-1 lg:col-span-3 lg:p-8">
            <div className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-indigo-50 text-wt-indigo">
              <Lock className="h-5 w-5" />
            </div>
            <h3 className="text-xl font-semibold tracking-[-0.02em] text-wt-ink">
              Real-Time Price &amp; Stock Guard
            </h3>
            <p className="mt-3 text-[15px] leading-relaxed text-wt-muted">
              Continuous price and stock monitoring with safe margin protection across every synced SKU.
            </p>
            <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-[#5E5CE6]/20 bg-[#5E5CE6]/10 px-3 py-1.5 text-[12px] font-medium text-wt-indigo">
              <span className="h-1.5 w-1.5 rounded-full bg-wt-indigo" />
              Safe Margin Locked
            </div>
          </article>

          <article className="rounded-3xl border border-black/[0.06] bg-white p-6 shadow-wt-sm transition-shadow hover:shadow-wt md:col-span-1 lg:col-span-2 lg:p-7">
            <div className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-50 text-wt-emerald">
              <Zap className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-semibold tracking-[-0.02em] text-wt-ink">
              Automated Fulfillment &amp; Tracking
            </h3>
            <p className="mt-3 text-[14px] leading-relaxed text-wt-muted">
              Auto-fulfill TikTok Shop US orders and sync valid tracking (including USPS) without manual uploads.
            </p>
            <p className="mt-6 text-[12px] font-medium text-wt-muted-2 tabular-nums">
              Avg. tracking sync &lt; 4s
            </p>
          </article>

          <article className="rounded-3xl border border-black/[0.06] bg-white p-6 shadow-wt-sm transition-shadow hover:shadow-wt md:col-span-1 lg:col-span-2 lg:p-7">
            <div className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-wt-surface text-wt-ink">
              <Sparkles className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-semibold tracking-[-0.02em] text-wt-ink">AI SmartEdit</h3>
            <p className="mt-3 text-[14px] leading-relaxed text-wt-muted">
              Optimize TikTok Shop listings with AI-tuned titles, descriptions, and conversion-ready creatives.
            </p>
          </article>

          <article className="rounded-3xl border border-black/[0.06] bg-white p-6 shadow-wt-sm transition-shadow hover:shadow-wt md:col-span-2 lg:col-span-2 lg:p-7">
            <div className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-wt-surface text-wt-ink">
              <BarChart3 className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-semibold tracking-[-0.02em] text-wt-ink">
              Unified Operations
            </h3>
            <p className="mt-3 text-[14px] leading-relaxed text-wt-muted">
              One view for orders, margins, sync health, and fulfillment status across every TikTok Shop US storefront.
            </p>
          </article>
        </div>

        <div className="mt-10 flex justify-center">
          <Button
            asChild
            className="h-11 rounded-full bg-black px-6 text-[14px] font-medium text-white hover:bg-black/90"
          >
            <a href={APP_URL}>Get Started</a>
          </Button>
        </div>
      </div>
    </section>
  );
}

function FeatureRows({ features }: { features: Feature[] }) {
  return (
    <section className="bg-wt-surface py-20 sm:py-24">
      <div className="mx-auto max-w-7xl space-y-16 px-4 sm:px-6 lg:px-8">
        {features.map((feature, index) => (
          <div
            key={feature.title}
            className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-14 ${
              index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
            }`}
          >
            <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
              <div className="mb-4 inline-flex items-center rounded-full bg-indigo-50 px-3 py-1 text-[11px] font-semibold tracking-[0.04em] text-wt-indigo">
                {feature.badge}
              </div>
              <h3 className="text-3xl font-semibold tracking-[-0.03em] text-wt-ink">{feature.title}</h3>
              <p className="mt-4 text-lg leading-relaxed text-wt-muted">{feature.description}</p>
              <Button
                asChild
                className="mt-6 h-11 rounded-full bg-black px-6 text-[14px] font-medium text-white hover:bg-black/90"
              >
                <a href={APP_URL}>Get Started</a>
              </Button>
            </div>

            <div className={index % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}>
              <div className="overflow-hidden rounded-3xl border border-black/[0.06] bg-white shadow-wt">
                <img src={feature.image} alt={feature.title} className="h-auto w-full" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
