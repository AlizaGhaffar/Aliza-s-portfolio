"use client";

import React, { useEffect, useState } from 'react';

// The label crossfades from "Copy" to "Copied" and back. Both words are always
// rendered (stacked in one grid cell), so the button never changes width.
export default function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      // Older browsers: select the text in a hidden field and copy that.
      const field = document.createElement('textarea');
      field.value = email;
      field.setAttribute('readonly', '');
      field.style.position = 'absolute';
      field.style.left = '-9999px';
      document.body.appendChild(field);
      field.select();
      document.execCommand('copy');
      field.remove();
    }
    setCopied(true);
  }

  return (
    <>
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? 'Email address copied' : 'Copy email address'}
      className="btn btn-secondary btn-sm"
    >
      <span className="grid" aria-hidden="true">
        <span
          className={`col-start-1 row-start-1 transition-[opacity,transform] duration-fast ${
            copied ? '-translate-y-1 opacity-0' : 'opacity-100'
          }`}
        >
          Copy email
        </span>
        <span
          className={`col-start-1 row-start-1 text-accent transition-[opacity,transform] duration-fast ${
            copied ? 'opacity-100' : 'translate-y-1 opacity-0'
          }`}
        >
          Copied
        </span>
      </span>
    </button>
    <span className="sr-only" aria-live="polite">
      {copied ? 'Email address copied to clipboard' : ''}
    </span>
    </>
  );
}
