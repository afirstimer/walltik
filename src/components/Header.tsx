'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ChevronDown, Menu, X, Puzzle, ShoppingCart, RefreshCw } from 'lucide-react';
import WallTikLogo from '@/components/WallTikLogo';

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://dashboard.walltik.com';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const goToApp = () => {
    window.location.href = APP_URL;
  };

  return (
    <header className="sticky top-0 z-50 border-b border-black/[0.06] bg-white/85 backdrop-blur-xl supports-[backdrop-filter]:bg-white/75">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 px-4 sm:h-16 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex shrink-0 items-center rounded-md outline-none transition-opacity hover:opacity-80 focus-visible:ring-2 focus-visible:ring-wt-indigo/40 focus-visible:ring-offset-2"
          aria-label="WallTik home"
        >
          <WallTikLogo size="md" priority />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          <div className="group relative">
            <button
              type="button"
              className="inline-flex h-9 items-center gap-1 rounded-full px-3 text-[13px] font-medium text-wt-muted transition-colors hover:bg-wt-surface hover:text-wt-ink"
            >
              Product
              <ChevronDown className="h-3.5 w-3.5 opacity-70 transition-transform group-hover:rotate-180" />
            </button>
            <div className="invisible absolute left-0 top-full z-50 pt-2 opacity-0 transition-all group-hover:visible group-hover:opacity-100">
              <div className="w-[300px] rounded-2xl border border-black/[0.06] bg-white p-1.5 shadow-wt">
                <Link
                  href="/features/extension-services"
                  className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-wt-ink transition-colors hover:bg-wt-surface"
                >
                  <Puzzle className="h-4 w-4 text-wt-indigo" />
                  Extension Services
                </Link>
                <Link
                  href="/features/buying-service"
                  className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-wt-ink transition-colors hover:bg-wt-surface"
                >
                  <ShoppingCart className="h-4 w-4 text-wt-indigo" />
                  Buying Service
                </Link>
                <Link
                  href="/features/automated-update-tracking"
                  className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-wt-ink transition-colors hover:bg-wt-surface"
                >
                  <RefreshCw className="h-4 w-4 text-wt-indigo" />
                  Automated Update Tracking
                </Link>
              </div>
            </div>
          </div>

          <div className="group relative">
            <button
              type="button"
              className="inline-flex h-9 items-center gap-1 rounded-full px-3 text-[13px] font-medium text-wt-muted transition-colors hover:bg-wt-surface hover:text-wt-ink"
            >
              Integrations
              <ChevronDown className="h-3.5 w-3.5 opacity-70 transition-transform group-hover:rotate-180" />
            </button>
            <div className="invisible absolute left-0 top-full z-50 pt-2 opacity-0 transition-all group-hover:visible group-hover:opacity-100">
              <div className="w-[220px] rounded-2xl border border-black/[0.06] bg-white p-1.5 shadow-wt">
                <Link href="/tiktok" className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-wt-ink transition-colors hover:bg-wt-surface">
                  <img src="/TikTok-Shop.svg" alt="" className="h-5 w-5" />
                  TikTok Shop
                </Link>
                <Link href="/amazon" className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-wt-ink transition-colors hover:bg-wt-surface">
                  <img src="/amazon-icon.svg" alt="" className="h-5 w-5" />
                  Amazon
                </Link>
                <Link href="/ebay" className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-wt-ink transition-colors hover:bg-wt-surface">
                  <img src="/ebay-icon.svg" alt="" className="h-5 w-5" />
                  eBay
                </Link>
                <Link href="/suppliers" className="block rounded-xl px-3 py-2.5 text-sm text-wt-ink transition-colors hover:bg-wt-surface">
                  Suppliers
                </Link>
              </div>
            </div>
          </div>

          <Link
            href="/pricing"
            className="inline-flex h-9 items-center rounded-full px-3 text-[13px] font-medium text-wt-muted transition-colors hover:bg-wt-surface hover:text-wt-ink"
          >
            Pricing
          </Link>
          <a
            href="#pricing"
            className="inline-flex h-9 items-center rounded-full px-3 text-[13px] font-medium text-wt-muted transition-colors hover:bg-wt-surface hover:text-wt-ink"
          >
            Enterprise
          </a>
          <Link
            href="/resources"
            className="inline-flex h-9 items-center rounded-full px-3 text-[13px] font-medium text-wt-muted transition-colors hover:bg-wt-surface hover:text-wt-ink"
          >
            Resources
          </Link>
        </nav>

        <div className="hidden shrink-0 items-center gap-2 lg:flex">
          <Button
            variant="ghost"
            className="h-9 rounded-full px-3.5 text-[13px] font-medium text-wt-muted hover:bg-wt-surface hover:text-wt-ink"
            onClick={goToApp}
          >
            Sign In
          </Button>
          <Button
            className="h-9 rounded-full bg-black px-4 text-[13px] font-medium text-white shadow-wt-sm transition-all hover:bg-black/90 hover:shadow-wt-lift"
            onClick={goToApp}
          >
            Start Free Trial
          </Button>
        </div>

        <div className="lg:hidden">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-expanded={isMenuOpen}
            aria-label="Toggle menu"
            className="h-9 w-9 rounded-full text-wt-ink hover:bg-wt-surface"
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="border-t border-black/[0.06] bg-white lg:hidden">
          <div className="max-h-[calc(100dvh-3.5rem)] space-y-1 overflow-y-auto px-4 py-3">
            <p className="px-3 pb-1 text-[11px] font-semibold uppercase tracking-wider text-wt-muted-2">Product</p>
            <Link href="/features/extension-services" className="block rounded-xl px-3 py-2.5 text-sm text-wt-ink hover:bg-wt-surface" onClick={() => setIsMenuOpen(false)}>
              Extension Services
            </Link>
            <Link href="/features/buying-service" className="block rounded-xl px-3 py-2.5 text-sm text-wt-ink hover:bg-wt-surface" onClick={() => setIsMenuOpen(false)}>
              Buying Service
            </Link>
            <Link href="/features/automated-update-tracking" className="block rounded-xl px-3 py-2.5 text-sm text-wt-ink hover:bg-wt-surface" onClick={() => setIsMenuOpen(false)}>
              Automated Update Tracking
            </Link>

            <p className="px-3 pb-1 pt-3 text-[11px] font-semibold uppercase tracking-wider text-wt-muted-2">Integrations</p>
            <Link href="/tiktok" className="block rounded-xl px-3 py-2.5 text-sm text-wt-ink hover:bg-wt-surface" onClick={() => setIsMenuOpen(false)}>TikTok Shop</Link>
            <Link href="/amazon" className="block rounded-xl px-3 py-2.5 text-sm text-wt-ink hover:bg-wt-surface" onClick={() => setIsMenuOpen(false)}>Amazon</Link>
            <Link href="/ebay" className="block rounded-xl px-3 py-2.5 text-sm text-wt-ink hover:bg-wt-surface" onClick={() => setIsMenuOpen(false)}>eBay</Link>
            <Link href="/suppliers" className="block rounded-xl px-3 py-2.5 text-sm text-wt-ink hover:bg-wt-surface" onClick={() => setIsMenuOpen(false)}>Suppliers</Link>

            <div className="my-2 border-t border-black/[0.06]" />

            <Link href="/pricing" className="block rounded-xl px-3 py-2.5 text-sm text-wt-ink hover:bg-wt-surface" onClick={() => setIsMenuOpen(false)}>Pricing</Link>
            <a href="#pricing" className="block rounded-xl px-3 py-2.5 text-sm text-wt-ink hover:bg-wt-surface" onClick={() => setIsMenuOpen(false)}>Enterprise</a>
            <Link href="/resources" className="block rounded-xl px-3 py-2.5 text-sm text-wt-ink hover:bg-wt-surface" onClick={() => setIsMenuOpen(false)}>Resources</Link>
            <Link href="/contact-us" className="block rounded-xl px-3 py-2.5 text-sm text-wt-ink hover:bg-wt-surface" onClick={() => setIsMenuOpen(false)}>Contact Us</Link>

            <div className="space-y-2 pt-3">
              <Button variant="outline" className="h-10 w-full rounded-full border-wt-border text-[13px]" onClick={goToApp}>
                Sign In
              </Button>
              <Button className="h-10 w-full rounded-full bg-black text-[13px] text-white hover:bg-black/90" onClick={goToApp}>
                Start Free Trial
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
