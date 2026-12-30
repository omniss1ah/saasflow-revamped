import type { Metadata } from 'next';
import React, { Suspense } from 'react';
import { SiteFooter } from '@/components/SiteFooter';
import { ContactWizard } from '@/components/ContactWizard';

export const metadata: Metadata = {
  title: 'Contact Sales',
  description: 'Tell SaaSFlow where your work slows down and get a custom n8n architecture plan.',
};

export default function ContactSalesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--paper)]">
      {/* Intentionally omits <header> to match Lindy.ai /contact-sales layout */}
      <main className="flex-1 py-14 sm:py-20 px-4">
        <Suspense fallback={<div className="text-center py-12 text-[var(--muted)]">Loading form...</div>}>
          <ContactWizard />
        </Suspense>
      </main>
      <SiteFooter />
    </div>
  );
}
