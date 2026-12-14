import Link from 'next/link';
import WallTikLogo from '@/components/WallTikLogo';

export default function Footer() {
  const footerLinks = {
    product: [
      { name: 'Extension Services', href: '/features/extension-services' },
      { name: 'Buying Services', href: '/features/buying-service' },
      { name: 'Automated Update Tracking', href: '/features/automated-update-tracking' },
      { name: 'Pricing', href: '/pricing' },
    ],
    integrations: [
      { name: 'TikTok Shop', href: '/tiktok' },
      { name: 'Amazon', href: '/amazon' },
      { name: 'eBay', href: '/ebay' },
      { name: 'Suppliers', href: '/suppliers' },
    ],
    resources: [
      { name: 'Resources', href: '/resources' },
      { name: 'Help Center', href: '/contact-us' },
      { name: 'Contact Us', href: '/contact-us' },
    ],
    company: [
      { name: 'About Us', href: '/about-us' },
      { name: 'Privacy Policy', href: '/privacy-policy' },
      { name: 'Refund Policy', href: '/refund-policy' },
      { name: 'Terms of Service', href: '/terms-of-service' },
      { name: 'Data Request', href: '/data-request' },
    ],
  };

  return (
    <footer className="border-t border-black/[0.06] bg-white text-wt-ink">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-1">
            <Link href="/" className="inline-flex items-center" aria-label="WallTik home">
              <WallTikLogo size="md" />
            </Link>
            <p className="mt-4 text-[13px] leading-relaxed text-wt-muted">
              WALLTIK LLC
              <br />
              1001 S MAIN ST STE 600
              <br />
              KALISPELL, MT 59901
              <br />
              <a href="mailto:support@walltik.com" className="hover:text-wt-ink">
                support@walltik.com
              </a>
              <br />
              <a href="tel:+15103455402" className="hover:text-wt-ink">
                (+1)-510-345-5402
              </a>
            </p>
          </div>

          {(
            [
              ['Product', footerLinks.product],
              ['Integrations', footerLinks.integrations],
              ['Resources', footerLinks.resources],
              ['Company', footerLinks.company],
            ] as const
          ).map(([title, links]) => (
            <div key={title}>
              <h3 className="mb-4 text-[13px] font-semibold tracking-[-0.01em] text-wt-ink">
                {title}
              </h3>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-[13px] text-wt-muted transition-colors hover:text-wt-ink"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-black/[0.06] pt-8 sm:flex-row sm:items-center">
          <p className="text-[13px] text-wt-muted-2">
            © 2026 Walltik. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/privacy-policy" className="text-[13px] text-wt-muted hover:text-wt-ink">
              Privacy Policy
            </Link>
            <Link href="/terms-of-service" className="text-[13px] text-wt-muted hover:text-wt-ink">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
