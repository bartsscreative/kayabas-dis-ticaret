'use client';

import { useRef, type ReactNode } from 'react';
import { Icon } from './icons';

export function SiteMenu({ label, children }: { label: string; children: ReactNode }) {
  const details = useRef<HTMLDetailsElement>(null);
  const toggle = useRef<HTMLElement>(null);

  return (
    <details
      className="site-menu"
      ref={details}
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false;
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && event.currentTarget.open) {
          event.currentTarget.open = false;
          toggle.current?.focus();
        }
      }}
    >
      <summary ref={toggle} aria-label={label}>
        <span className="menu-open"><Icon name="menu" /></span>
        <span className="menu-close"><Icon name="close" /></span>
      </summary>
      <div className="menu-panel" onClick={(event) => {
        if (event.target instanceof Element && event.target.closest('a') && details.current) details.current.open = false;
      }}>
        {children}
      </div>
    </details>
  );
}
