'use client';

import { useEffect } from 'react';
import type { ReactNode } from 'react';
import { startSync } from '@/lib/sync';

export default function AppProviders({
  children,
}: {
  children: ReactNode;
}) {
  useEffect(() => {
    let stop: (() => void) | void;
    try {
      stop = startSync();
    } catch (error) {
      console.warn('Background sync could not start', error);
    }

    if ('serviceWorker' in navigator) {
      navigator.serviceWorker
        .register('/service-worker.js')
        .catch((error) => {
          console.warn('PWA worker registration failed', error);
        });
    }

    return () => {
      if (typeof stop === 'function') stop();
    };
  }, []);

  // The splash is a CSS-only overlay so content is never hidden when
  // JavaScript is slow, blocked, or fails on older phones.
  return (
    <div className="app-shell theme-chaim">
      <div className="splash-screen" aria-hidden="true">
        <img src="/assets/logo/logo.png" alt="" />
        <div className="splash-title">
          <span className="club-initial-black">C</span>HAIM{' '}
          <span className="club-initial-yellow">P</span>HOS
        </div>
        <p className="club-slogan">
          <span className="slogan-black">E</span>nkindle.{' '}
          <span className="slogan-yellow">E</span>xpand.{' '}
          <span className="slogan-red">E</span>ternalise.
        </p>
        <span className="splash-loader" />
      </div>
      {children}
    </div>
  );
}
