'use client';

import { Button } from '@/components/ui/button';
import { Play } from 'lucide-react';
import { useEffect, useState } from 'react';
import DashboardPreview from '@/components/DashboardPreview';

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://dashboard.walltik.com';

type HeroSlide = {
  title1: string;
  title2: string;
  title3: string;
  description: string;
  image: string;
  url: string;
  button: string;
};

type HeroSectionProps = {
  slides?: HeroSlide[];
};

export default function HeroSection({ slides }: HeroSectionProps) {
  if (slides && slides.length > 0) {
    return <SlideHero slides={slides} />;
  }

  return <HomeHero />;
}

function HomeHero() {
  const goToApp = () => {
    window.location.href = APP_URL;
  };

  return (
    <section className="relative overflow-hidden bg-white pb-8 pt-16 sm:pt-20 lg:pt-24">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(ellipse_at_top,_rgba(245,245,247,0.9)_0%,_rgba(255,255,255,0)_70%)]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center rounded-full border border-black/[0.06] bg-wt-surface px-3.5 py-1.5 text-[11px] font-medium tracking-[0.04em] text-wt-muted sm:text-[12px]">
            WALLTIK OS 2.0 • TIKTOK SHOP US DROPSHIPPING ENGINE
          </div>

          <h1 className="display-tight text-4xl font-semibold tracking-[-0.03em] text-wt-ink sm:text-5xl lg:text-[64px]">
            Scale your TikTok Shop US.
            <span className="mt-1 block text-wt-muted sm:mt-2">Zero manual fulfillment.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-wt-muted sm:text-lg">
            Seamlessly import products from Amazon &amp; eBay into{' '}
            <span className="font-medium text-wt-ink">dashboard.walltik.com</span>, guard price &amp; stock in real time,
            and auto-fulfill cross-border orders with tracking updates at scale.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button
              size="lg"
              className="h-12 rounded-full bg-black px-7 text-[15px] font-medium text-white shadow-wt-sm transition-all hover:-translate-y-0.5 hover:bg-black hover:shadow-wt-lift"
              onClick={goToApp}
            >
              Start 14-Day Free Trial — $1
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-12 rounded-full border-wt-border bg-white px-7 text-[15px] font-medium text-wt-ink shadow-none hover:bg-wt-surface"
              asChild
            >
              <a href="#features">
                <Play className="h-4 w-4 fill-current" />
                Watch 1-Min Tour
              </a>
            </Button>
          </div>

          <p className="mt-4 text-[13px] text-wt-muted-2">
            No credit card required · Trusted by 12,000+ US sellers
          </p>
        </div>

        <div className="relative mt-14 sm:mt-16 lg:mt-20">
          <DashboardPreview />
        </div>
      </div>
    </section>
  );
}

function SlideHero({ slides }: { slides: HeroSlide[] }) {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);

  useEffect(() => {
    if (slides.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentSlideIndex((prevIndex) => (prevIndex + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [slides]);

  return (
    <div className="relative overflow-hidden bg-white">
      <div
        className="flex transition-transform duration-1000 ease-in-out"
        style={{ transform: `translateX(-${currentSlideIndex * 100}%)` }}
      >
        {slides.map((slide, index) => (
          <section key={`${slide.title1}-${index}`} className="w-full flex-shrink-0 py-16 sm:py-20 lg:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="grid items-center gap-12 lg:grid-cols-2">
                <div className="text-center lg:text-left">
                  <h1 className="text-4xl font-semibold tracking-[-0.03em] text-wt-ink sm:text-5xl lg:text-6xl">
                    {slide.title1}{' '}
                    <span className="text-wt-muted">{slide.title2}</span>
                    {slide.title3 ? (
                      <>
                        <br />
                        {slide.title3}
                      </>
                    ) : null}
                  </h1>

                  <p className="mt-6 text-lg leading-relaxed text-wt-muted">{slide.description}</p>

                  {slide.url ? (
                    <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start">
                      <Button
                        asChild
                        size="lg"
                        className="h-12 rounded-full bg-black px-8 text-[15px] font-medium text-white hover:bg-black/90"
                      >
                        <a href={slide.url}>{slide.button}</a>
                      </Button>
                    </div>
                  ) : null}
                </div>

                <div className="relative">
                  <div className="overflow-hidden rounded-3xl border border-black/[0.06] bg-wt-surface shadow-wt">
                    <img
                      src={slide.image}
                      alt={`${slide.title1} ${slide.title2} ${slide.title3}`.trim()}
                      className="h-auto w-full"
                      loading={index === 0 ? 'eager' : 'lazy'}
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>

      {slides.length > 1 ? (
        <div className="absolute bottom-6 left-1/2 z-30 flex -translate-x-1/2 space-x-2">
          {slides.map((slide, index) => (
            <button
              key={`${slide.title1}-dot-${index}`}
              type="button"
              aria-label={`Go to slide ${index + 1}`}
              onClick={() => setCurrentSlideIndex(index)}
              className={`h-2.5 rounded-full transition-all ${
                index === currentSlideIndex ? 'w-8 bg-wt-ink' : 'w-2.5 bg-wt-border hover:bg-wt-muted-2'
              }`}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}
