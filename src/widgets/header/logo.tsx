import { Sofa } from 'lucide-react';
import Link from 'next/link';
import { siteConfig } from '@/shared/config/site';

export function Logo() {
  return (
    <Link
      href="/"
      className="flex items-center gap-2 text-xl font-bold tracking-tight text-foreground"
      aria-label={`${siteConfig.name} - página inicial`}
    >
      <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
        <Sofa aria-hidden className="size-5" />
      </span>
      {siteConfig.name}
    </Link>
  );
}
