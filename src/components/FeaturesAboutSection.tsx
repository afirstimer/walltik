import { Button } from '@/components/ui/button';

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://dashboard.walltik.com';

type Feature = {
  title: string;
  description1: string;
  description2: string;
  image: string;
  badge: string;
};

type FeatureSectionProps = {
  features: Feature[];
};

export default function FeaturesAboutSection({ features }: FeatureSectionProps) {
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
            <div className={index % 2 === 1 ? '' : 'lg:col-start-2'}>
              <h3 className="mb-4 text-3xl font-semibold tracking-[-0.03em] text-wt-ink">
                {feature.title}
              </h3>
              <p className="mb-4 text-lg leading-relaxed text-wt-muted">{feature.description1}</p>
              <p className="mb-6 text-lg leading-relaxed text-wt-muted">{feature.description2}</p>
              <Button
                asChild
                className="h-11 rounded-full bg-wt-ink px-6 text-[14px] font-medium text-wt-bg hover:opacity-90"
              >
                <a href={APP_URL}>Start 14-Day Free Trial — $1</a>
              </Button>
            </div>

            <div className={index % 2 === 1 ? '' : 'lg:col-start-1 lg:row-start-1'}>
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
