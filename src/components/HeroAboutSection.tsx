import { Star } from 'lucide-react';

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

export default function HeroAboutSection({ title }: HeroSectionProps) {
  return (
    <section className="bg-wt-ink py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="text-center lg:text-left">
            <h1 className="display-tight text-4xl font-semibold tracking-[-0.03em] text-wt-bg sm:text-5xl lg:text-6xl">
              {title.title1}
              <br />
              <span className="text-wt-bg opacity-70">{title.title2}</span>
              <br />
              {title.title3}
            </h1>

            <p className="mt-6 text-lg leading-relaxed text-wt-bg opacity-70 sm:text-xl">
              {title.description}
            </p>

            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
              <div className="flex items-center gap-1 text-wt-emerald" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} className="h-5 w-5 fill-current" />
                ))}
              </div>
              <p className="text-sm text-wt-bg opacity-70">4.9 · 11,000+ reviews</p>
            </div>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-3xl border border-white/10 shadow-wt">
              <img src={title.image} alt="About WallTik" className="h-auto w-full" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
