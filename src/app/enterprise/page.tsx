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
      subtitle="Deploy SaaSFlow workflows inside your own VPC or self-hosted n8n cluster with full auditability, custom SLAs, and dedicated engineering support."
      highlights={[
        { title: 'VPC & Self-Hosted', desc: 'Run n8n workers and PostgreSQL logs inside your own cloud perimeter with zero external data retention.' },
        { title: '99.95% Uptime SLA', desc: 'Redundant queue workers, dead-letter recovery, and real-time PagerDuty/Slack alerting.' },
        { title: 'Dedicated Architects', desc: 'Work directly with senior workflow engineers to map, build, and maintain mission-critical pipelines.' },
      ]}
      checklist={[
        'SAML SSO & role-based access control',
        'Custom n8n node & internal API integration',
        'SOC 2 aligned logging & retention policies',
        'Staging & production Git promotion flow',
      ]}
    />
  );
}
