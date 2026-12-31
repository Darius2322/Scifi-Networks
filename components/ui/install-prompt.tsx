'use client';

import { useEffect, useState } from 'react';

type InstallEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };

const KEY = 'scifi-install-dismissed';

/**
 * A slim "install the app" card for phones. On Android/Chrome it triggers the
 * real install prompt; on iPhone (no such prompt exists) it explains the Share
 * menu route. Hidden once installed, and once dismissed.
 */
export function InstallPrompt() {
  const [evt, setEvt] = useState<InstallEvent | null>(null);
  const [ios, setIos] = useState(false);
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    try {
      if (localStorage.getItem(KEY)) return;
    } catch {}
    const standalone =
      window.matchMedia('(display-mode: standalone)').matches || (navigator as unknown as { standalone?: boolean }).standalone;
    if (standalone) return;
    const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent);
    if (isIos) {
      setIos(true);
      setHidden(false);
    }
    function onPrompt(e: Event) {
      e.preventDefault();
      setEvt(e as InstallEvent);
      setHidden(false);
    }
    window.addEventListener('beforeinstallprompt', onPrompt);
    return () => window.removeEventListener('beforeinstallprompt', onPrompt);
  }, []);

  function dismiss() {
    setHidden(true);
    try {
      localStorage.setItem(KEY, '1');
    } catch {}
  }

  async function install() {
    if (!evt) return;
    await evt.prompt();
    await evt.userChoice;
    dismiss();
  }

  if (hidden || (!evt && !ios)) return null;

  return (
    <div
      className="sm:hidden fixed inset-x-3 z-20 flex items-center gap-3 rounded-2xl border border-paper-200 bg-paper-100/90 p-3 pr-2 shadow-lg backdrop-blur-md"
      style={{ bottom: 'calc(env(safe-area-inset-bottom) + 96px)' }}
      role="dialog"
      aria-label="Install the SciFi Networks app"
    >
      <img src="/icons/icon-192.png" alt="" width={40} height={40} className="h-10 w-10 rounded-xl" />
      <div className="min-w-0 flex-1 text-sm leading-snug">
        <p className="font-semibold text-ink-950">Get the SciFi app</p>
        <p className="text-ink-700">{ios ? 'Tap Share, then Add to Home Screen.' : 'Add it to your home screen for one-tap access.'}</p>
      </div>
      {!ios && (
        <button type="button" onClick={install} className="btn-primary !h-9 !px-4">
          Install
        </button>
      )}
      <button type="button" onClick={dismiss} aria-label="Dismiss" className="p-2 text-ink-700 hover:text-ink-950">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </button>
    </div>
  );
}
