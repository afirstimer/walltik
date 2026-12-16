import { Button } from '@/components/ui/button';

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://dashboard.walltik.com';

type HeroTitle = {
  title1: string;
  title2: string;
  title3: string;
  description: string;
  image: string;
  url: string;
};

type HeroSectionProps = {
  title: HeroTitle;
};

export default function HeroSupplierSection({ title }: HeroSectionProps) {
  return (
    <section className="bg-wt-bg pb-16 pt-16 sm:pt-20 lg:pb-24 lg:pt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="display-tight text-4xl font-semibold tracking-[-0.03em] text-wt-ink sm:text-5xl lg:text-6xl">
            {title.title1}
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-wt-muted">
            {title.description}
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3">
            <Button
              asChild
              size="lg"
              className="h-12 rounded-full bg-wt-ink px-8 text-[15px] font-medium text-wt-bg hover:opacity-90"
            >
              <a href={title.url || APP_URL}>Start 14-Day Free Trial — $1</a>
            </Button>
            <p className="text-[13px] text-wt-muted-2">14-day trial for $1 · Cancel anytime</p>
          </div>
        </div>
      </div>
    </section>
  );
}
