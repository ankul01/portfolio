'use client';

import { Check, Copy, Mail } from 'lucide-react';
import { useEffect, useState } from 'react';

const buttonOutline =
  'inline-flex h-10 items-center justify-center gap-2 rounded-md border border-border bg-card px-4 text-sm font-medium whitespace-nowrap text-foreground transition-colors duration-150 hover:border-border-strong hover:bg-surface';

/** One-click copy of the email address, joined to a mailto link. */
export function CopyEmailButton({
  email,
  className = '',
  label = 'Copy Email',
}: {
  email: string;
  className?: string;
  label?: string;
}) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      // Fallback: mailto link beside button remains usable
    }
  }

  return (
    <span className={`flex sm:inline-flex ${className}`}>
      <button
        type="button"
        onClick={copy}
        className={`${buttonOutline} flex-1 rounded-r-none border-r-0 sm:flex-none`}
      >
        {copied ? (
          <Check aria-hidden className="size-4 text-success" />
        ) : (
          <Copy aria-hidden className="size-4 text-muted-foreground" />
        )}
        <span aria-live="polite">{copied ? 'Copied' : label}</span>
      </button>
      <a
        href={`mailto:${email}`}
        aria-label={`Send an email to ${email}`}
        title={email}
        className={`${buttonOutline} rounded-l-none px-3`}
      >
        <Mail aria-hidden className="size-4 text-muted-foreground" />
      </a>
    </span>
  );
}
