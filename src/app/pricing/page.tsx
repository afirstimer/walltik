import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PricingSection from '@/components/PricingSection';
import FAQSection from '@/components/FAQSection';
import TrustSection from '@/components/TrustSection';

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <section className="border-b border-black/[0.04] bg-white pb-4 pt-16 sm:pt-20">
          <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
            <p className="mb-4 text-[12px] font-medium tracking-[0.06em] text-wt-muted-2">
              WALLTIK PRICING
            </p>
            <h1 className="text-4xl font-semibold tracking-[-0.03em] text-wt-ink sm:text-5xl">
              Pick a plan that matches your TikTok Shop US workflow
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-wt-muted sm:text-lg">
              From sourcing on Amazon &amp; eBay to automated fulfillment and tracking—choose the capacity that fits how you operate in{' '}
              <span className="font-medium text-wt-ink">dashboard.walltik.com</span>.
            </p>
          </div>
        </section>

        <TrustSection />
        <PricingSection />
        <FAQSection />
      </main>
      <Footer />
    </div>
  );
}
