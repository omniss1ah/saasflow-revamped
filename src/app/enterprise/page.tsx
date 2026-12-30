import type { Metadata } from 'next';
import React from 'react';
import { MarketingLanding } from '@/components/MarketingLanding';

export const metadata: Metadata = {
  title: 'Enterprise',
  description: 'Self-hosted n8n clusters, VPC isolation, and dedicated workflow engineering.',
};

export default function EnterprisePage() {
  return (
    <MarketingLanding
      eyebrow="Enterprise"
      title="Automation built for"
      italicWord="enterprise scale."
      subtitle="Deploy SaaSFlow workflows inside your own VPC or self-hosted n8n cluster with full run history and hands-on engineering support."
      highlights={[
        { title: 'VPC & Self-Hosted', desc: 'Run n8n workers and PostgreSQL logs inside your own cloud perimeter so your data stays under your control.' },
        { title: 'Failure Alerts', desc: 'Retries, failed-run handling, and alerts sent to the channel your team already watches.' },
        { title: 'Dedicated Architects', desc: 'Work directly with senior workflow engineers to map, build, and maintain mission-critical pipelines.' },
      ]}
      checklist={[
        'Scoped API credentials & environment isolation',
        'Custom n8n node & internal API integration',
        'PostgreSQL execution logging & retention controls',
        'Staging & production Git promotion flow',
      ]}
    />
  );
}
