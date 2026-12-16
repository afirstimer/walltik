'use client';

import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ChevronDown, Menu, X, Puzzle, ShoppingCart, RefreshCw } from 'lucide-react';
import WallTikLogo from '@/components/WallTikLogo';

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://dashboard.walltik.com';

type NavMenuId = 'product' | 'integrations' | null;

type NavDropdownProps = {
  id: Exclude<NavMenuId, null>;
  label: string;
  openMenu: NavMenuId;
  setOpenMenu: (id: NavMenuId) => void;
  panelClassName: string;
  children: ReactNode;
};

function NavDropdown({
  id,
  label,
  openMenu,
  setOpenMenu,
  panelClassName,
  children,
}: NavDropdownProps) {
  const isOpen = openMenu === id;
  const containerRef = useRef<HTMLDivElement>(null);
  const menuId = useId();

  const close = useCallback(() => setOpenMenu(null), [setOpenMenu]);

  useEffect(() => {
    if (!isOpen) return;

    const onPointerDown = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        close();
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        close();
        containerRef.current?.querySelector<HTMLButtonElement>('button')?.focus();
      }
    };

    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, close]);

  return (
    <div
      ref={containerRef}
      className="relative"
      onMouseEnter={() => setOpenMenu(id)}
      onMouseLeave={() => setOpenMenu(null)}
    >
      <button
        type="button"
        aria-expanded={isOpen}
        aria-haspopup="menu"
        aria-controls={menuId}
        onClick={() => setOpenMenu(isOpen ? null : id)}
        className="inline-flex h-9 items-center gap-1 rounded-full px-3 text-[13px] font-medium text-wt-muted transition-colors hover:bg-wt-surface hover:text-wt-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wt-indigo focus-visible:ring-offset-2"
      >
        {label}
        <ChevronDown
          className={`h-3.5 w-3.5 opacity-70 transition-transform ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>
      <div
        id={menuId}
        role="menu"
        aria-label={label}
        hidden={!isOpen}
        className={`absolute left-0 top-full z-50 pt-2 ${isOpen ? 'visible opacity-100' : 'invisible opacity-0'} transition-opacity`}
      >
        <div className={`rounded-2xl border border-wt-hairline bg-wt-bg p-1.5 shadow-wt ${panelClassName}`}>
          {children}
        </div>
      </div>
    </div>
  );
}

const menuLinkClass =
  'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-wt-ink transition-colors hover:bg-wt-surface focus-visible:bg-wt-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-wt-indigo';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<NavMenuId>(null);

  const goToApp = () => {
    window.location.href = APP_URL;
  };

  return (
    <header className="sticky top-0 z-50 border-b border-wt-hairline bg-wt-bg/85 backdrop-blur-xl supports-[backdrop-filter]:bg-wt-bg/75">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 px-4 sm:h-16 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex shrink-0 items-center rounded-md outline-none transition-opacity hover:opacity-80 focus-visible:ring-2 focus-visible:ring-wt-indigo focus-visible:ring-offset-2"
          aria-label="WallTik home"
        >
          <WallTikLogo size="md" priority />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          <NavDropdown
            id="product"
            label="Product"
            openMenu={openMenu}
            setOpenMenu={setOpenMenu}
            panelClassName="w-[300px]"
          >
            <Link role="menuitem" href="/features/extension-services" className={menuLinkClass} onClick={() => setOpenMenu(null)}>
              <Puzzle className="h-4 w-4 text-wt-indigo" />
              Extension Services
            </Link>
            <Link role="menuitem" href="/features/buying-service" className={menuLinkClass} onClick={() => setOpenMenu(null)}>
              <ShoppingCart className="h-4 w-4 text-wt-indigo" />
              Buying Service
            </Link>
            <Link role="menuitem" href="/features/automated-update-tracking" className={menuLinkClass} onClick={() => setOpenMenu(null)}>
              <RefreshCw className="h-4 w-4 text-wt-indigo" />
              Automated Update Tracking
            </Link>
          </NavDropdown>

          <NavDropdown
            id="integrations"
            label="Integrations"
            openMenu={openMenu}
            setOpenMenu={setOpenMenu}
            panelClassName="w-[220px]"
          >
            <Link role="menuitem" href="/tiktok" className={menuLinkClass} onClick={() => setOpenMenu(null)}>
              <img src="/TikTok-Shop.svg" alt="" className="h-5 w-5" />
              TikTok Shop
            </Link>
            <Link role="menuitem" href="/amazon" className={menuLinkClass} onClick={() => setOpenMenu(null)}>
              <img src="/amazon-icon.svg" alt="" className="h-5 w-5" />
              Amazon
            </Link>
            <Link role="menuitem" href="/ebay" className={menuLinkClass} onClick={() => setOpenMenu(null)}>
              <img src="/ebay-icon.svg" alt="" className="h-5 w-5" />
              eBay
            </Link>
            <Link role="menuitem" href="/suppliers" className={`${menuLinkClass} block`} onClick={() => setOpenMenu(null)}>
              Suppliers
            </Link>
          </NavDropdown>

          <Link
            href="/pricing"
            className="inline-flex h-9 items-center rounded-full px-3 text-[13px] font-medium text-wt-muted transition-colors hover:bg-wt-surface hover:text-wt-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wt-indigo focus-visible:ring-offset-2"
          >
            Pricing
          </Link>
          <Link
            href="/contact-us"
            className="inline-flex h-9 items-center rounded-full px-3 text-[13px] font-medium text-wt-muted transition-colors hover:bg-wt-surface hover:text-wt-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wt-indigo focus-visible:ring-offset-2"
          >
            Enterprise
          </Link>
          <Link
            href="/resources"
            className="inline-flex h-9 items-center rounded-full px-3 text-[13px] font-medium text-wt-muted transition-colors hover:bg-wt-surface hover:text-wt-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wt-indigo focus-visible:ring-offset-2"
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
            className="h-9 rounded-full bg-wt-ink px-4 text-[13px] font-medium text-wt-bg shadow-wt-sm transition-all hover:opacity-90 hover:shadow-wt-lift"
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
        <div className="border-t border-wt-hairline bg-wt-bg lg:hidden">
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

            <div className="my-2 border-t border-wt-hairline" />

            <Link href="/pricing" className="block rounded-xl px-3 py-2.5 text-sm text-wt-ink hover:bg-wt-surface" onClick={() => setIsMenuOpen(false)}>Pricing</Link>
            <Link href="/contact-us" className="block rounded-xl px-3 py-2.5 text-sm text-wt-ink hover:bg-wt-surface" onClick={() => setIsMenuOpen(false)}>Enterprise</Link>
            <Link href="/resources" className="block rounded-xl px-3 py-2.5 text-sm text-wt-ink hover:bg-wt-surface" onClick={() => setIsMenuOpen(false)}>Resources</Link>
            <Link href="/contact-us" className="block rounded-xl px-3 py-2.5 text-sm text-wt-ink hover:bg-wt-surface" onClick={() => setIsMenuOpen(false)}>Contact Us</Link>

            <div className="space-y-2 pt-3">
              <Button variant="outline" className="h-10 w-full rounded-full border-wt-border text-[13px]" onClick={goToApp}>
                Sign In
              </Button>
              <Button className="h-10 w-full rounded-full bg-wt-ink text-[13px] text-wt-bg hover:opacity-90" onClick={goToApp}>
                Start Free Trial
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
