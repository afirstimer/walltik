'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { X, Settings, Shield } from 'lucide-react';

export type CookieConsent = {
  essential: boolean;
  analytics: boolean;
  marketing: boolean;
  personalization: boolean;
};

export type ConsentChoice = 'all' | 'custom' | 'essential-only';

interface CookieConsentProps {
  onConsent?: (consent: CookieConsent) => void;
}

export default function CookieConsent({ onConsent }: CookieConsentProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [consent, setConsent] = useState<CookieConsent>({
    essential: true,
    analytics: false,
    marketing: false,
    personalization: false,
  });

  useEffect(() => {
    const hasConsent = localStorage.getItem('cookie-consent');
    if (!hasConsent) {
      setIsVisible(true);
    }
  }, []);

  const saveConsent = (choice: ConsentChoice) => {
    let newConsent: CookieConsent;

    switch (choice) {
      case 'all':
        newConsent = {
          essential: true,
          analytics: true,
          marketing: true,
          personalization: true,
        };
        break;
      case 'essential-only':
        newConsent = {
          essential: true,
          analytics: false,
          marketing: false,
          personalization: false,
        };
        break;
      case 'custom':
        newConsent = consent;
        break;
      default:
        newConsent = consent;
    }

    setConsent(newConsent);
    localStorage.setItem('cookie-consent', JSON.stringify(newConsent));
    localStorage.setItem('cookie-consent-date', new Date().toISOString());

    if (onConsent) {
      onConsent(newConsent);
    }

    setIsVisible(false);
    setShowSettings(false);
  };

  if (!isVisible) return null;

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-end bg-wt-ink/40">
        <div className="mx-auto w-full max-w-[90vw] rounded-t-3xl border border-wt-hairline bg-wt-bg shadow-wt md:max-w-2xl lg:max-w-4xl">
          <div className="p-6 md:p-8">
            <div className="mb-4 flex items-start justify-between gap-3">
              <div className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-wt-indigo" />
                <h3 className="text-lg font-semibold tracking-[-0.02em] text-wt-ink">
                  Your privacy choices
                </h3>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsVisible(false)}
                aria-label="Dismiss cookie notice"
                className="rounded-full text-wt-muted hover:bg-wt-surface hover:text-wt-ink"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>

            <div className="mb-6">
              <p className="mb-4 leading-relaxed text-wt-muted">
                We use cookies and similar technologies to run the site, personalize your experience,
                and measure traffic. With your consent, WallTik and its partners may process personal
                data from your device, including IP address and pages you visit.
              </p>

              <p className="mb-2 text-sm font-medium text-wt-ink">How we use data</p>
              <ul className="mb-6 space-y-2 text-sm text-wt-muted">
                {[
                  'Store or access information on your device',
                  'Select content and ads, and build personalization profiles',
                  'Measure advertising and content performance',
                  'Analyze audiences',
                  'Develop and improve our product',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-wt-indigo" />
                    {item}
                  </li>
                ))}
              </ul>

              <p className="text-xs text-wt-muted-2">
                By accepting, you agree to cookies as described in our{' '}
                <a href="/privacy-policy" className="font-medium text-wt-indigo underline-offset-2 hover:underline">
                  Privacy Policy
                </a>
                . You can change or refuse non-essential cookies anytime.
              </p>
            </div>

            <div className="flex flex-col justify-end gap-3 sm:flex-row">
              <Button
                variant="outline"
                size="lg"
                onClick={() => setShowSettings(true)}
                className="h-11 rounded-full border-wt-border"
              >
                <Settings className="h-4 w-4" />
                Cookie settings
              </Button>

              <Button
                variant="ghost"
                size="lg"
                onClick={() => saveConsent('essential-only')}
                className="h-11 rounded-full text-wt-muted hover:bg-wt-surface hover:text-wt-ink"
              >
                Essential only
              </Button>

              <Button
                size="lg"
                onClick={() => saveConsent('all')}
                className="h-11 rounded-full bg-wt-ink text-wt-bg hover:opacity-90"
              >
                Accept all
              </Button>
            </div>
          </div>
        </div>
      </div>

      {showSettings && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-wt-ink/40 p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cookie-settings-title"
            className="max-h-[80vh] w-full max-w-[95vw] overflow-y-auto rounded-3xl border border-wt-hairline bg-wt-bg shadow-wt md:max-w-2xl"
          >
            <div className="flex items-center justify-between border-b border-wt-hairline p-6">
              <h3 id="cookie-settings-title" className="text-xl font-semibold tracking-[-0.02em] text-wt-ink">
                Cookie settings
              </h3>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowSettings(false)}
                aria-label="Close cookie settings"
                className="rounded-full"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>

            <div className="space-y-4 p-6">
              {(
                [
                  {
                    key: 'essential' as const,
                    title: 'Essential',
                    summary: 'Required for the site to function',
                    detail:
                      'Necessary for core features and security. These cannot be turned off.',
                    disabled: true,
                  },
                  {
                    key: 'analytics' as const,
                    title: 'Analytics',
                    summary: 'Help us understand how people use the site',
                    detail:
                      'Count visits and traffic sources so we can improve performance and navigation.',
                    disabled: false,
                  },
                  {
                    key: 'marketing' as const,
                    title: 'Marketing',
                    summary: 'Deliver more relevant advertising',
                    detail:
                      'May be set by advertising partners to build interest profiles across sites.',
                    disabled: false,
                  },
                  {
                    key: 'personalization' as const,
                    title: 'Personalization',
                    summary: 'Remember preferences and enhance features',
                    detail:
                      'Enable the site to remember choices you make and provide enhanced features.',
                    disabled: false,
                  },
                ] as const
              ).map((item) => (
                <div key={item.key} className="rounded-2xl border border-wt-hairline bg-wt-surface/60 p-4">
                  <div className="mb-2 flex items-center justify-between gap-4">
                    <div>
                      <h4 className="font-medium text-wt-ink">{item.title}</h4>
                      <p className="text-sm text-wt-muted">{item.summary}</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={consent[item.key]}
                      disabled={item.disabled}
                      aria-label={item.title}
                      onChange={(e) =>
                        setConsent({
                          ...consent,
                          [item.key]: e.target.checked,
                        })
                      }
                      className="h-4 w-4 rounded border-wt-border text-wt-indigo accent-[var(--wt-indigo)]"
                    />
                  </div>
                  <p className="text-sm text-wt-muted">{item.detail}</p>
                </div>
              ))}
            </div>

            <div className="flex justify-end gap-3 border-t border-wt-hairline p-6">
              <Button
                variant="outline"
                onClick={() => setShowSettings(false)}
                className="h-10 rounded-full border-wt-border"
              >
                Cancel
              </Button>
              <Button
                onClick={() => saveConsent('custom')}
                className="h-10 rounded-full bg-wt-ink text-wt-bg hover:opacity-90"
              >
                Save preferences
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
