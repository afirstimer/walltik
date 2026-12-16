const timeline = [
  {
    year: '2023',
    title: 'Founded',
    description:
      'Founded in November 2023, WallTik is an e-commerce ecosystem for digital entrepreneurs and creators, with a focus on US and UK markets—product sourcing, fulfillment, marketing automation, and monetization in one platform.',
  },
  {
    year: '2024',
    title: 'Shopify app launched',
    description:
      'Flagship shop management connected to Shop APIs: order processing, affiliate workflows, and campaigns designed for scale.',
  },
  {
    year: '2025',
    title: '1M+ dropshippers',
    description:
      'Grew the platform for shop owners and influencers to collaborate, cross-promote, and operate with shared tooling.',
  },
  {
    year: '2025',
    title: 'Partnerships expanded',
    description:
      'Affiliate integration for creators to earn commissions without owning a shop, with tracking, analytics, and automated payouts.',
  },
];

export default function TimelineSection() {
  return (
    <section className="overflow-x-auto bg-wt-surface py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="mb-10 text-center text-3xl font-semibold tracking-[-0.03em] text-wt-ink sm:text-4xl">
          WallTik milestones
        </h2>
        <div className="flex min-w-[900px] space-x-10 sm:min-w-full sm:space-x-8">
          {timeline.map((item) => (
            <div key={`${item.year}-${item.title}`} className="relative w-72 flex-shrink-0">
              <p className="text-4xl font-semibold tracking-[-0.03em] text-wt-indigo tabular-nums">
                {item.year}
              </p>
              <div className="relative my-4 h-px w-full bg-wt-border">
                <div className="absolute left-0 top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-wt-indigo" />
              </div>
              <h3 className="text-[13px] font-semibold uppercase tracking-[0.04em] text-wt-ink">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-wt-muted">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
