'use client';

import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { Icon } from './icons';

export function SiteMenu({ label, closeLabel, children }: {
  label: string;
  closeLabel: string;
  children: ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const timer = useRef<number | undefined>(undefined);
  const id = useId();
  const [open, setOpen] = useState(false);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  function close(animate = true) {
    const panel = dialog.current;
    if (!panel?.open || panel.dataset.closing) return;
    if (!animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      panel.close();
      return;
    }
    panel.dataset.closing = 'true';
    timer.current = window.setTimeout(() => panel.close(), 230);
  }

  return (
    <div className="site-menu">
      <button
        type="button" className="menu-trigger" aria-label={label}
        aria-haspopup="dialog" aria-expanded={open} aria-controls={id}
        onClick={() => {
          dialog.current?.showModal();
          setOpen(true);
        }}
      >
        <span className="menu-trigger-label">{label}</span><Icon name="menu" />
      </button>
      <dialog
        className="menu-dialog" id={id} ref={dialog} aria-label={label}
        onClose={() => {
          if (dialog.current) delete dialog.current.dataset.closing;
          setOpen(false);
        }}
        onCancel={(event) => { event.preventDefault(); close(); }}
        onKeyDown={(event) => {
          if (event.key !== 'Tab') return;
          const controls = event.currentTarget.querySelectorAll<HTMLElement>('a[href], button:not([disabled])');
          const first = controls[0];
          const last = controls[controls.length - 1];
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last?.focus();
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first?.focus();
          }
        }}
        onClick={(event) => {
          if (event.target instanceof Element && event.target.closest('a')) close(false);
        }}
      >
        <div className="shell menu-layout" data-lenis-prevent>
          <div className="menu-top">
            <p>{label}</p>
            <button type="button" className="menu-dismiss" onClick={() => close()}>
              <span>{closeLabel}</span><Icon name="close" />
            </button>
          </div>
          {children}
        </div>
      </dialog>
    </div>
  );
}
