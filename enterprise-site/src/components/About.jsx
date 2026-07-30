import React from 'react';
import { Button, Row, Col } from 'antd';
import { CheckCircleOutlined } from '@ant-design/icons';

const DIFFERENTIATORS = [
  'Embedded delivery teams — not just slide decks and recommendations',
  'Proprietary performance benchmarking across 180+ industries',
  'Full P&L accountability on all transformation programs',
  'Active board advisory relationships at 60+ global enterprises',
  'Multilingual teams across every major economic region',
];

export default function About() {
  return (
    <section id="about" style={{ background: 'var(--color-cream)', padding: '100px 0' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 48px' }}>
        <Row gutter={[64, 64]} align="middle">
          <Col xs={24} lg={12}>
            <div style={{ position: 'relative' }}>
              <div
                style={{
                  position: 'absolute',
                  top: 24,
                  left: 24,
                  right: -24,
                  bottom: -24,
                  background: 'var(--color-navy)',
                  zIndex: 0,
                }}
              />
              <img
                src="https://images.unsplash.com/photo-1573164574511-73c773193279?w=800&h=900&fit=crop&auto=format"
                alt="Apex Meridian partners meeting with enterprise client leadership"
                style={{
                  width: '100%',
                  height: 520,
                  objectFit: 'cover',
                  position: 'relative',
                  zIndex: 1,
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  bottom: 36,
                  right: -12,
                  background: 'var(--color-gold)',
                  color: '#FFFFFF',
                  padding: '20px 28px',
                  zIndex: 2,
                }}
              >
                <div
                  style={{ fontFamily: 'var(--font-heading)', fontSize: 32, fontWeight: 700, lineHeight: 1, marginBottom: 4 }}
                >
                  18+
                </div>
                <div
                  style={{ fontFamily: 'var(--font-body)', fontSize: 12, fontWeight: 500, letterSpacing: '0.04em', opacity: 0.88 }}
                >
                  Years of enterprise excellence
                </div>
              </div>
            </div>
          </Col>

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
                Why Apex Meridian
              </span>
            </div>

            <h2
              style={{
                fontFamily: 'var(--font-heading)',
                color: 'var(--color-navy)',
                fontSize: 'clamp(30px, 3.5vw, 44px)',
                fontWeight: 700,
                lineHeight: 1.15,
                marginBottom: 20,
              }}
            >
              We don't advise from the outside. We build from within.
            </h2>

            <p
              style={{
                fontFamily: 'var(--font-body)',
                color: 'var(--color-gray-400)',
                fontSize: 16,
                lineHeight: 1.75,
                marginBottom: 36,
              }}
            >
              Since 2006, Apex Meridian has partnered with the world's most complex organizations
              to solve problems that matter. We embed our senior principals alongside your teams,
              take accountability for results, and measure our success by the sustainable value we
              create — not the hours we bill.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 40 }}>
              {DIFFERENTIATORS.map((item) => (
                <div key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                  <CheckCircleOutlined style={{ color: 'var(--color-gold)', fontSize: 17, marginTop: 2, flexShrink: 0 }} />
                  <span style={{ fontFamily: 'var(--font-body)', color: 'var(--color-gray-700)', fontSize: 14, lineHeight: 1.6 }}>
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <Button
              type="primary"
              href="#contact"
              style={{
                fontFamily: 'var(--font-body)',
                background: 'var(--color-navy)',
                color: '#FFFFFF',
                border: 'none',
                fontWeight: 600,
                fontSize: 13,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                padding: '14px 32px',
                height: 'auto',
                borderRadius: 0,
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = '#1a2f5e')}
              onMouseLeave={(e) => (e.currentTarget.style.background = 'var(--color-navy)')}
            >
              Meet our leadership
            </Button>
          </Col>
        </Row>
      </div>
    </section>
  );
}
