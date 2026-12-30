import React from 'react';
import Link from 'next/link';

/** Demos are separate apps behind the same domain, so they need a normal page load instead of client routing. */
export function ToolLink({ href, className, children }: { href: string; className?: string; children: React.ReactNode }) {
  if (href.startsWith('http')) {
    return (
      <a href={href} className={className}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}
