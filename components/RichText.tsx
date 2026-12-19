import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Fragment } from 'react';
import type { RichText as RichTextValue } from '@/lib/content';

export function RichText({
  value,
  boldClassName = 'font-semibold text-foreground',
}: {
  value: RichTextValue;
  boldClassName?: string;
}) {
  if (typeof value === 'string') {
    return <>{value}</>;
  }

  return (
    <>
      {value.map((segment, index) => {
        if (typeof segment === 'string') {
          return <Fragment key={index}>{segment}</Fragment>;
        }
        if ('bold' in segment) {
          return (
            <strong key={index} className={boldClassName || undefined}>
              {segment.bold}
            </strong>
          );
        }
        if ('code' in segment) {
          return (
            <code key={index} className="metric text-[0.85em]">
              {segment.code}
            </code>
          );
        }
        if (segment.external) {
          return (
            <a
              key={index}
              href={segment.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-0.5 font-medium text-link underline-offset-4 hover:underline"
            >
              {segment.link}
              <ArrowUpRight aria-hidden className="size-3.5" />
            </a>
          );
        }
        return (
          <Link
            key={index}
            href={segment.href}
            className="font-medium text-link underline-offset-4 hover:underline"
          >
            {segment.link}
          </Link>
        );
      })}
    </>
  );
}
