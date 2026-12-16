'use client';

import { Check, LayoutDashboard, Package, RefreshCw, ShoppingBag, Truck } from 'lucide-react';
import WallTikLogo from '@/components/WallTikLogo';

const syncRows = [
  { name: 'Wireless Earbuds Pro', source: 'Amazon', status: 'Auto-Fulfillment Active' },
  { name: 'Minimal Desk Lamp', source: 'eBay', status: 'Tracking Synced' },
  { name: 'Travel Organizer Set', source: 'Amazon', status: 'Stock Guard On' },
];

const chartPoints = 'M0,72 C40,68 60,40 100,46 C140,52 160,18 200,28 C240,38 260,12 300,22 C320,26 340,40 360,34';

export default function DashboardPreview() {
  return (
    <div className="relative mx-auto w-full max-w-5xl">
      <div className="overflow-hidden rounded-2xl border border-wt-hairline bg-wt-bg shadow-wt sm:rounded-3xl">
        {/* Browser chrome */}
        <div className="flex items-center gap-3 border-b border-wt-hairline bg-wt-surface/80 px-4 py-3">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
          </div>
          <div className="mx-auto flex h-7 w-full max-w-md items-center justify-center rounded-full border border-wt-hairline bg-wt-bg px-3">
            <span className="truncate text-[12px] font-medium text-wt-muted tabular-nums">
              dashboard.walltik.com
            </span>
          </div>
        </div>

        <div className="grid min-h-[360px] lg:grid-cols-[200px_1fr]">
          {/* Sidebar */}
          <aside className="hidden border-r border-wt-hairline bg-wt-surface/50 p-4 lg:block">
            <div className="mb-6 px-2">
              <WallTikLogo size="sm" />
            </div>
            <nav className="space-y-1 text-[13px]">
              {[
                { icon: LayoutDashboard, label: 'Dashboard', active: true },
                { icon: ShoppingBag, label: 'Storefront' },
                { icon: Package, label: 'Products' },
                { icon: Truck, label: 'Fulfillment' },
                { icon: RefreshCw, label: 'Integrations' },
              ].map(({ icon: Icon, label, active }) => (
                <div
                  key={label}
                  className={`flex items-center gap-2.5 rounded-xl px-3 py-2 ${
                    active
                      ? 'bg-wt-bg font-medium text-wt-ink shadow-wt-sm'
                      : 'text-wt-muted'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </div>
              ))}
            </nav>
          </aside>

          {/* Main panel */}
          <div className="relative p-4 sm:p-6">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-[15px] font-semibold tracking-[-0.02em] text-wt-ink">
                    TikTok Shop US Storefront
                  </h3>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-wt-emerald-soft px-2 py-0.5 text-[11px] font-medium text-wt-emerald">
                    <span className="h-1.5 w-1.5 rounded-full bg-wt-emerald motion-safe:animate-pulse" />
                    Live
                  </span>
                </div>
                <p className="mt-1 text-[12px] text-wt-muted-2">Real-time overview · Cross-border automation</p>
              </div>
            </div>

            <div className="mb-5 grid gap-3 sm:grid-cols-3">
              <MetricCard
                label="Gross Volume"
                value="$142,850.20"
                delta="+12.4%"
              />
              <MetricCard label="Total Orders" value="4,812" delta="+8.1%" />
              <MetricCard label="Fulfillment Rate" value="99.8%" delta="Tracking" />
            </div>

            <div className="grid gap-4 lg:grid-cols-[1.2fr_1fr]">
              <div className="rounded-2xl border border-wt-hairline bg-wt-surface/60 p-4">
                <div className="mb-3 flex items-center justify-between">
                  <p className="text-[12px] font-medium text-wt-muted">Sales trend</p>
                  <p className="text-[11px] text-wt-muted-2 tabular-nums">Last 30 days</p>
                </div>
                <svg viewBox="0 0 360 90" className="h-24 w-full text-wt-indigo" aria-hidden="true">
                  <defs>
                    <linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="currentColor" stopOpacity="0.18" />
                      <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path d={`${chartPoints} L360,90 L0,90 Z`} fill="url(#chartFill)" />
                  <path d={chartPoints} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                </svg>
              </div>

              <div className="rounded-2xl border border-wt-hairline bg-wt-bg p-4">
                <p className="mb-3 text-[12px] font-medium text-wt-muted">Real-Time Sync</p>
                <ul className="space-y-2.5">
                  {syncRows.map((row) => (
                    <li key={row.name} className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-wt-surface text-[10px] font-semibold text-wt-muted">
                        {row.source.slice(0, 2).toUpperCase()}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[12px] font-medium text-wt-ink">{row.name}</p>
                        <p className="text-[11px] text-wt-muted-2">{row.status}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating status chips */}
      <div className="pointer-events-none absolute -right-2 top-24 hidden motion-safe:animate-float sm:block md:-right-4 lg:-right-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-wt-hairline bg-wt-bg px-3 py-1.5 shadow-wt-sm">
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-wt-emerald-soft text-wt-emerald">
            <Check className="h-3 w-3" strokeWidth={3} />
          </span>
          <span className="text-[12px] font-medium text-wt-ink tabular-nums">Synced in 3.2s</span>
        </div>
      </div>
      <div
        className="pointer-events-none absolute -left-2 bottom-16 hidden motion-safe:animate-float sm:block md:-left-4 lg:-left-8"
        style={{ animationDelay: '1.2s' }}
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-wt-hairline bg-wt-bg px-3 py-1.5 shadow-wt-sm">
          <span className="h-2 w-2 rounded-full bg-wt-indigo" />
          <span className="text-[12px] font-medium text-wt-ink">Tracking Uploaded</span>
        </div>
      </div>
    </div>
  );
}

function MetricCard({
  label,
  value,
  delta,
}: {
  label: string;
  value: string;
  delta: string;
}) {
  return (
    <div className="rounded-2xl border border-wt-hairline bg-wt-bg p-3.5 shadow-wt-sm">
      <p className="text-[11px] font-medium text-wt-muted-2">{label}</p>
      <div className="mt-1 flex items-baseline justify-between gap-2">
        <p className="text-[18px] font-semibold tracking-[-0.03em] text-wt-ink tabular-nums sm:text-[20px]">
          {value}
        </p>
        <span className="text-[11px] font-medium text-wt-emerald tabular-nums">{delta}</span>
      </div>
    </div>
  );
}
