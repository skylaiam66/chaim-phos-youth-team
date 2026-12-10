'use client';

export default function GlobalError({ reset }: { reset: () => void }) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 12,
          padding: 24,
          textAlign: 'center',
          fontFamily: 'system-ui, sans-serif',
          background: '#f3f5f4',
          color: '#12262b',
        }}
      >
        <h1 style={{ margin: 0 }}>CHAIM PHOS could not load</h1>
        <p style={{ margin: 0, color: '#56686c' }}>
          Please check your connection and try again.
        </p>
        <button
          onClick={() => reset()}
          style={{
            border: 0,
            borderRadius: 10,
            padding: '12px 20px',
            background: '#0b4f5c',
            color: '#ffffff',
            fontWeight: 700,
            fontSize: 16,
          }}
        >
          Try again
        </button>
      </body>
    </html>
  );
}
