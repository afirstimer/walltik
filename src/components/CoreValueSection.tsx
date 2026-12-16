import { Cog, Lightbulb, Store, Telescope } from 'lucide-react';

export default function CoreValueSection() {
  const values = [
    {
      name: 'Connectivity',
      image: <Store size={24} className="text-wt-indigo" />,
      description:
        'Price and stock monitoring tools that track real-time availability from platforms like Amazon, Walmart, and Sephora.',
    },
    {
      name: 'Innovation',
      image: <Lightbulb size={24} className="text-wt-indigo" />,
      description:
        'Product import and editing extensions, enabling fast listing creation and Flash Sale optimization.',
    },
    {
      name: 'Automation',
      image: <Cog size={24} className="text-wt-indigo" />,
      description:
        'Order checkout automation, saving time and reducing human error when fulfilling orders across multiple platforms.',
    },
    {
      name: 'Communication',
      image: <Telescope size={24} className="text-wt-indigo" />,
      description:
        'Telegram-based order notifications, improving responsiveness and operational awareness.',
    },
  ];

  const statics = [
    { name: '1.8M +', description: 'Dropshippers use Walltik' },
    { name: '$1B+', description: 'Earned by our dropshippers' },
    { name: '800M+', description: 'Winning products available' },
  ];

  return (
    <section className="bg-wt-bg py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="text-3xl font-semibold tracking-[-0.03em] text-wt-ink sm:text-4xl">
          Our values
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-base text-wt-muted sm:text-lg">
          Value-added services that support the WallTik ecosystem.
        </p>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 md:grid-cols-4">
          {values.map((value) => (
            <div
              key={value.name}
              className="rounded-3xl border border-wt-hairline bg-wt-surface p-6 text-left shadow-wt-sm"
            >
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-wt-indigo-soft">
                {value.image}
              </div>
              <h3 className="text-lg font-semibold tracking-[-0.02em] text-wt-ink">{value.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-wt-muted">{value.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          {statics.map((value) => (
            <div key={value.name} className="rounded-2xl px-4 py-2 text-center">
              <p className="text-2xl font-semibold tracking-[-0.03em] text-wt-ink tabular-nums">
                {value.name}
              </p>
              <p className="mt-1 text-sm text-wt-muted">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
