import FeatureSwimlane from '@/components/FeatureSwimlane';
import { Button } from '@/components/ui/button';
import { BarChart3, Lock, Sparkles, Zap } from 'lucide-react';
import type { ReactNode } from 'react';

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

type BentoCard = {
  title: string;
  description: string;
  header: ReactNode;
  footer?: ReactNode;
};

const BENTO_CARDS: BentoCard[] = [
  {
    title: '1-Click Multi-Source Import',
    description:
      '1-click multi-source import from Amazon & eBay into your TikTok Shop catalog—titles, media, variants, and pricing mapped cleanly.',
    header: (
      <div className="mb-6 flex items-center gap-2">
        <img src="/amazon-icon.svg" alt="" className="h-7 w-7 opacity-80" />
        <span className="text-wt-muted-2">→</span>
        <img src="/ebay-icon.svg" alt="" className="h-7 w-7 opacity-80" />
        <span className="text-wt-muted-2">→</span>
        <img src="/TikTok-Shop.svg" alt="" className="h-7 w-7" />
      </div>
    ),
    footer: (
      <div className="rounded-2xl border border-wt-hairline bg-wt-surface p-4">
        <div className="flex items-center justify-between text-[12px]">
          <span className="font-medium text-wt-ink">Import queue</span>
          <span className="rounded-full bg-wt-emerald-soft px-2 py-0.5 font-medium text-wt-emerald tabular-nums">
            Ready
          </span>
        </div>
        <div
          className="mt-3 h-1.5 overflow-hidden rounded-full bg-wt-hairline"
          role="progressbar"
          aria-valuenow={86}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Import queue"
        >
          <div className="h-full w-[86%] rounded-full bg-wt-indigo" />
        </div>
      </div>
    ),
  },
  {
    title: 'Real-Time Price & Stock Guard',
    description:
      'Continuous price and stock monitoring with safe margin protection across every synced SKU.',
    header: (
      <div className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-wt-indigo-soft text-wt-indigo">
        <Lock className="h-5 w-5" />
      </div>
    ),
    footer: (
      <div className="inline-flex items-center gap-2 rounded-full border border-wt-hairline bg-wt-indigo-soft px-3 py-1.5 text-[12px] font-medium text-wt-indigo">
        <span className="h-1.5 w-1.5 rounded-full bg-wt-indigo" />
        Safe Margin Locked
      </div>
    ),
  },
  {
    title: 'Automated Fulfillment & Tracking',
    description:
      'Auto-fulfill TikTok Shop US orders and sync valid tracking (including USPS) without manual uploads.',
    header: (
      <div className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-wt-emerald-soft text-wt-emerald">
        <Zap className="h-5 w-5" />
      </div>
    ),
    footer: (
      <p className="text-[12px] font-medium text-wt-muted-2 tabular-nums">
        Avg. tracking sync &lt; 4s
      </p>
    ),
  },
  {
    title: 'AI SmartEdit',
    description:
      'Optimize TikTok Shop listings with AI-tuned titles, descriptions, and conversion-ready creatives.',
    header: (
      <div className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-wt-surface text-wt-ink">
        <Sparkles className="h-5 w-5" />
      </div>
    ),
  },
  {
    title: 'Unified Operations',
    description:
      'One view for orders, margins, sync health, and fulfillment status across every TikTok Shop US storefront.',
    header: (
      <div className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-wt-surface text-wt-ink">
        <BarChart3 className="h-5 w-5" />
      </div>
    ),
  },
];

export default function FeaturesSection({ features }: FeatureSectionProps) {
  if (features && features.length > 0) {
    return <FeatureRows features={features} />;
  }

  return <FeatureBento />;
}

function FeatureBento() {
  return (
    <section id="features" className="overflow-x-clip bg-wt-surface py-20 sm:py-24">
      <div className="mx-auto mb-12 max-w-7xl px-4 text-center sm:mb-14 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-semibold tracking-[-0.03em] text-wt-ink sm:text-4xl">
          Source. Protect. Fulfill. Scale.
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base text-wt-muted sm:text-lg">
          WallTik automates TikTok Shop US dropshipping—from Amazon &amp; eBay import to tracking
          updates—in one workspace.
        </p>
      </div>

      <FeatureSwimlane>
        {BENTO_CARDS.map((card) => (
          <article
            key={card.title}
            role="listitem"
            className="feature-swimlane-card flex min-h-[22rem] flex-col rounded-[28px] border border-wt-hairline bg-wt-bg p-7 shadow-wt-sm sm:min-h-[24rem] sm:p-8"
          >
            {card.header}
            <h3 className="text-[1.35rem] font-semibold leading-snug tracking-[-0.025em] text-wt-ink">
              {card.title}
            </h3>
            <p className="mt-3 text-[15px] leading-relaxed text-wt-muted">{card.description}</p>
            {card.footer ? <div className="mt-auto pt-8">{card.footer}</div> : null}
          </article>
        ))}
      </FeatureSwimlane>

      <div className="mt-6 flex justify-center px-4 sm:mt-8">
        <Button
          asChild
          className="h-11 rounded-full bg-wt-ink px-6 text-[14px] font-medium text-wt-bg hover:opacity-90"
        >
          <a href={APP_URL}>Start 14-Day Free Trial — $1</a>
        </Button>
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
              <div className="mb-4 inline-flex items-center rounded-full bg-wt-indigo-soft px-3 py-1 text-[11px] font-semibold tracking-[0.04em] text-wt-indigo">
                {feature.badge}
              </div>
              <h3 className="text-3xl font-semibold tracking-[-0.03em] text-wt-ink">{feature.title}</h3>
              <p className="mt-4 text-lg leading-relaxed text-wt-muted">{feature.description}</p>
              <Button
                asChild
                className="mt-6 h-11 rounded-full bg-wt-ink px-6 text-[14px] font-medium text-wt-bg hover:opacity-90"
              >
                <a href={APP_URL}>Start 14-Day Free Trial — $1</a>
              </Button>
            </div>

            <div className={index % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}>
              <div className="overflow-hidden rounded-3xl border border-wt-hairline bg-wt-bg shadow-wt">
                <img src={feature.image} alt={feature.title} className="h-auto w-full" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
