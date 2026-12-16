'use client';

import { Button } from '@/components/ui/button';
import { useEffect, useState } from 'react';
import DashboardPreview from '@/components/DashboardPreview';

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://dashboard.walltik.com';

function resolveCtaUrl(url: string) {
  if (!url || url === '#') return APP_URL;
  return url;
}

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
    <section className="relative overflow-hidden bg-wt-bg pb-8 pt-16 sm:pt-20 lg:pt-24">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(ellipse_at_top,_color-mix(in_srgb,var(--wt-surface)_90%,transparent)_0%,_transparent_70%)]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center rounded-full border border-wt-hairline bg-wt-surface px-3.5 py-1.5 text-[12px] font-medium tracking-[0.02em] text-wt-muted">
            WALLTIK OS 2.0 • TIKTOK SHOP US DROPSHIPPING ENGINE
          </div>

          <h1 className="display-tight text-4xl font-semibold tracking-[-0.03em] text-wt-ink sm:text-5xl lg:text-[64px]">
            Scale your TikTok Shop US.
            <span className="mt-1 block text-wt-muted sm:mt-2">Zero manual fulfillment.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-wt-muted sm:text-lg">
            Import products from Amazon &amp; eBay into your WallTik dashboard, guard price &amp; stock
            in real time, and auto-fulfill cross-border orders with tracking updates at scale.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button
              size="lg"
              className="h-12 rounded-full bg-wt-ink px-7 text-[15px] font-medium text-wt-bg shadow-wt-sm transition-all hover:-translate-y-0.5 hover:opacity-90 hover:shadow-wt-lift"
              onClick={goToApp}
            >
              Start 14-Day Free Trial — $1
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-12 rounded-full border-wt-border bg-wt-bg px-7 text-[15px] font-medium text-wt-ink shadow-none hover:bg-wt-surface"
              asChild
            >
              <a href="#features">See capabilities</a>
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
  const [isPaused, setIsPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setPrefersReducedMotion(media.matches);
    sync();
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (slides.length <= 1 || isPaused || prefersReducedMotion) return;

    const interval = setInterval(() => {
      setCurrentSlideIndex((prevIndex) => (prevIndex + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [slides, isPaused, prefersReducedMotion]);

  const goToSlide = (index: number) => {
    setCurrentSlideIndex(index);
    setIsPaused(true);
  };

  return (
    <div
      className="relative overflow-hidden bg-wt-bg"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setIsPaused(false);
        }
      }}
    >
      <div
        className={`flex ${prefersReducedMotion ? '' : 'transition-transform duration-1000 ease-in-out'}`}
        style={{ transform: `translateX(-${currentSlideIndex * 100}%)` }}
      >
        {slides.map((slide, index) => (
          <section
            key={`${slide.title1}-${index}`}
            className="w-full flex-shrink-0 py-16 sm:py-20 lg:py-24"
            aria-hidden={index !== currentSlideIndex}
          >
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

                  {slide.url !== undefined && slide.url !== '' ? (
                    <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start">
                      <Button
                        asChild
                        size="lg"
                        className="h-12 rounded-full bg-wt-ink px-8 text-[15px] font-medium text-wt-bg hover:opacity-90"
                        tabIndex={index === currentSlideIndex ? undefined : -1}
                      >
                        <a href={resolveCtaUrl(slide.url)}>{slide.button}</a>
                      </Button>
                    </div>
                  ) : null}
                </div>

                <div className="relative">
                  <div className="overflow-hidden rounded-3xl border border-wt-hairline bg-wt-surface shadow-wt">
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
        <div
          className="absolute bottom-6 left-1/2 z-30 flex -translate-x-1/2 items-center gap-1"
          role="tablist"
          aria-label="Hero slides"
        >
          {slides.map((slide, index) => (
            <button
              key={`${slide.title1}-dot-${index}`}
              type="button"
              role="tab"
              aria-selected={index === currentSlideIndex}
              aria-label={`Go to slide ${index + 1}`}
              onClick={() => goToSlide(index)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wt-indigo"
            >
              <span
                className={`rounded-full transition-all ${
                  index === currentSlideIndex ? 'h-2.5 w-8 bg-wt-ink' : 'h-2.5 w-2.5 bg-wt-border hover:bg-wt-muted-2'
                }`}
              />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
