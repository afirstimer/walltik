const brands = [
  { name: 'TikTok Shop', src: '/TikTok-Shop.svg' },
  { name: 'amazon', src: '/amazon.svg' },
  { name: 'ebay', src: '/ebay.svg' },
  { name: 'stripe', label: 'stripe' },
  { name: 'CLOUDFLARE', label: 'CLOUDFLARE' },
  { name: 'USPS', label: 'USPS' },
];

export default function TrustSection() {
  return (
    <section className="border-y border-black/[0.04] bg-white py-12 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="mb-8 text-center text-[13px] font-medium text-wt-muted-2 sm:text-[14px]">
          Trusted by top cross-border sellers and integrated with
        </p>

        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6 sm:gap-x-14">
          {brands.map((brand) =>
            brand.src ? (
              <img
                key={brand.name}
                src={brand.src}
                alt={brand.name}
                className="h-7 w-auto opacity-50 grayscale transition-opacity hover:opacity-80 sm:h-8"
              />
            ) : (
              <span
                key={brand.name}
                className="text-[13px] font-semibold tracking-[0.08em] text-wt-muted-2 opacity-70 sm:text-[14px]"
              >
                {brand.label}
              </span>
            )
          )}
        </div>
      </div>
    </section>
  );
}
