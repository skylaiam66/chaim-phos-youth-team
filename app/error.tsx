'use client';

import { useEffect } from 'react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Page error', error);
  }, [error]);

  return (
    <section className="main error-screen">
      <h1>Something went wrong</h1>
      <p className="muted">
        This page could not load on your device. Check your connection and try again.
      </p>
      <div className="error-actions">
        <button className="btn" onClick={() => reset()}>
          Try again
        </button>
        <a className="btn btn-ghost" href="/">
          Go home
        </a>
      </div>
    </section>
  );
}
