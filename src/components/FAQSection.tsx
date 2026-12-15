'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://dashboard.walltik.com';

const faqs = [
  {
    question: 'How does 1-click product import work?',
    answer:
      'Select any Amazon or eBay listing and WallTik maps title, media, variants, and pricing into your TikTok Shop draft in dashboard.walltik.com—ready to review and publish.',
  },
  {
    question: 'What is included in automated fulfillment & tracking?',
    answer:
      'Order routing, supplier purchase automation, inventory sync, carrier tracking upload (including USPS), and status updates back to TikTok Shop US—so fulfillment runs without manual steps.',
  },
  {
    question: 'How does the $1 / 14-day trial work?',
    answer:
      'Start with full platform access for 14 days at $1. Cancel anytime during the trial. After the trial, choose Starter, Advanced, or Master—billed monthly or annually (25% savings on annual).',
  },
  {
    question: 'Which suppliers does WallTik support?',
    answer:
      'WallTik is built for TikTok Shop US merchants sourcing primarily from Amazon and eBay, with buying services and fulfillment automation for cross-border operations.',
  },
  {
    question: 'What AI and scale features are available?',
    answer:
      'AI SmartEdit optimizes listing titles, descriptions, and creatives. Advanced unlocks SmartEdit, automated fulfillment & tracking, and Sourcing Product Agent Service. Master adds dedicated account management, API access, custom integrations, and white label.',
  },
];

export default function FAQSection() {
  return (
    <section id="faq" className="bg-wt-surface py-20 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center sm:mb-12">
          <h2 className="text-3xl font-semibold tracking-[-0.03em] text-wt-ink sm:text-4xl">
            Frequently asked questions
          </h2>
          <p className="mt-4 text-base text-wt-muted">
            Everything you need to know about WallTik automation
          </p>
        </div>

        <Accordion type="single" collapsible className="w-full rounded-3xl border border-black/[0.06] bg-white px-5 shadow-wt-sm sm:px-6">
          {faqs.map((faq, index) => (
            <AccordionItem key={faq.question} value={`item-${index}`} className="border-black/[0.06]">
              <AccordionTrigger className="py-5 text-left text-[15px] font-semibold tracking-[-0.01em] text-wt-ink hover:no-underline">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="pb-5 text-[14px] leading-relaxed text-wt-muted">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <div className="mt-12 rounded-3xl border border-black/[0.06] bg-wt-ink px-6 py-10 text-center shadow-wt sm:px-10">
          <h3 className="text-2xl font-semibold tracking-[-0.03em] text-white sm:text-[28px]">
            Start your WallTik trial today
          </h3>
          <p className="mx-auto mt-3 max-w-md text-[15px] text-white/70">
            Join 12,000+ US sellers automating TikTok Shop import, inventory, and fulfillment.
          </p>
          <Button
            asChild
            className="mt-7 h-12 rounded-full bg-white px-7 text-[15px] font-medium text-wt-ink hover:bg-white/95"
          >
            <a href={APP_URL}>Start 14-day trial for $1</a>
          </Button>
        </div>
      </div>
    </section>
  );
}
