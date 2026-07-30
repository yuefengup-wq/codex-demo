import React from 'react';
import { Row, Col } from 'antd';

const INDUSTRIES = [
  { name: 'Financial Services', count: '87 engagements' },
  { name: 'Energy & Utilities', count: '54 engagements' },
  { name: 'Manufacturing', count: '68 engagements' },
  { name: 'Healthcare & Life Sciences', count: '43 engagements' },
  { name: 'Technology & Telecom', count: '72 engagements' },
  { name: 'Consumer & Retail', count: '38 engagements' },
  { name: 'Infrastructure & Transport', count: '29 engagements' },
  { name: 'Public Sector', count: '21 engagements' },
];

export default function Industries() {
  return (
    <section id="industries" style={{ background: 'var(--color-navy)', padding: '88px 0' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 48px' }}>
        <Row justify="space-between" align="bottom" gutter={[32, 32]} style={{ marginBottom: 56 }}>
          <Col xs={24} lg={12}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
              <div style={{ width: 32, height: 2, background: 'var(--color-gold)' }} />
              <span
                style={{
                  fontFamily: 'var(--font-body)',
                  color: 'var(--color-gold)',
                  fontSize: 11,
                  fontWeight: 600,
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                }}
              >
                Industry Expertise
              </span>
            </div>
            <h2
              style={{
                fontFamily: 'var(--font-heading)',
                color: '#FFFFFF',
                fontSize: 'clamp(28px, 3.5vw, 42px)',
                fontWeight: 700,
                lineHeight: 1.15,
                maxWidth: 420,
                margin: 0,
              }}
            >
              Deep sector knowledge. Proven at scale.
            </h2>
          </Col>
          <Col xs={24} lg={12}>
            <p
              style={{
                fontFamily: 'var(--font-body)',
                color: 'rgba(255,255,255,0.55)',
                fontSize: 14,
                lineHeight: 1.7,
                maxWidth: 320,
                margin: 0,
              }}
            >
              Our principals average 22 years of industry experience in their respective sectors —
              not generalist consultants wearing industry labels.
            </p>
          </Col>
        </Row>

        <Row gutter={[0, 0]}>
          {INDUSTRIES.map(({ name, count }) => (
            <Col key={name} xs={12} sm={12} lg={6}>
              <div
                style={{
                  padding: '28px 24px',
                  border: '1px solid rgba(196,146,42,0.1)',
                  margin: '-1px 0 0 -1px',
                  borderBottom: '2px solid transparent',
                  transition: 'all 0.2s',
                  cursor: 'default',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'var(--color-navy-light)';
                  e.currentTarget.style.borderBottomColor = 'var(--color-gold)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = '';
                  e.currentTarget.style.borderBottomColor = 'transparent';
                }}
              >
                <div
                  style={{
                    fontFamily: 'var(--font-body)',
                    color: '#FFFFFF',
                    fontSize: 15,
                    fontWeight: 600,
                    marginBottom: 6,
                    lineHeight: 1.3,
                  }}
                >
                  {name}
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-body)',
                    color: 'rgba(196,146,42,0.7)',
                    fontSize: 12,
                    fontWeight: 500,
                    letterSpacing: '0.04em',
                  }}
                >
                  {count}
                </div>
              </div>
            </Col>
          ))}
        </Row>
      </div>
    </section>
  );
}
