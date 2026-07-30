import React from 'react';

const CLIENTS = [
  'Blackstone Capital',
  'Verizon Enterprise',
  'Siemens AG',
  'JPMorgan Chase',
  'Shell Global',
  'Nestlé S.A.',
  'Airbus Group',
];

export default function ClientLogos() {
  return (
    <section
      style={{
        background: 'var(--color-white)',
        borderBottom: '1px solid rgba(11,28,61,0.08)',
        padding: '48px 0',
      }}
    >
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 48px' }}>
        <p
          style={{
            fontFamily: 'var(--font-body)',
            color: 'var(--color-gray-300)',
            fontSize: 11,
            fontWeight: 600,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            textAlign: 'center',
            marginBottom: 36,
          }}
        >
          Trusted by industry leaders across the globe
        </p>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '24px 48px',
          }}
        >
          {CLIENTS.map((name) => (
            <span
              key={name}
              style={{
                fontFamily: 'var(--font-heading)',
                color: 'rgba(11,28,61,0.28)',
                fontSize: 15,
                fontWeight: 700,
                letterSpacing: '0.01em',
                cursor: 'default',
                userSelect: 'none',
                transition: 'color 0.2s',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'rgba(11,28,61,0.55)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(11,28,61,0.28)')}
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
