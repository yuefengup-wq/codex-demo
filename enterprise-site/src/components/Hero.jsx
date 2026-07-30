import React from 'react';
import { Button, Row, Col } from 'antd';
import { ArrowRightOutlined, RiseOutlined, SafetyCertificateOutlined, GlobalOutlined } from '@ant-design/icons';

const TRUST_INDICATORS = [
  { icon: <RiseOutlined />, label: '22% avg. revenue growth' },
  { icon: <SafetyCertificateOutlined />, label: 'ISO 27001 certified' },
  { icon: <GlobalOutlined />, label: 'Operations in 42 countries' },
];

const styles = {
  section: {
    background: 'var(--color-navy)',
    minHeight: '100vh',
    position: 'relative',
    overflow: 'hidden',
    paddingTop: 160,
    paddingBottom: 120,
  },
  gridOverlay: {
    position: 'absolute',
    inset: 0,
    backgroundImage: 'linear-gradient(rgba(196,146,42,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(196,146,42,0.04) 1px, transparent 1px)',
    backgroundSize: '60px 60px',
    pointerEvents: 'none',
  },
  imagePanel: {
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 0,
    width: '42%',
    overflow: 'hidden',
    display: 'none',
  },
  image: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    objectPosition: 'center',
    opacity: 0.35,
  },
  imageGradient: {
    position: 'absolute',
    inset: 0,
    background: 'linear-gradient(to right, #0B1C3D 0%, transparent 50%)',
  },
  eyebrow: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    marginBottom: 32,
  },
  eyebrowLine: {
    width: 40,
    height: 2,
    background: 'var(--color-gold)',
  },
  eyebrowText: {
    fontFamily: 'var(--font-body)',
    color: 'var(--color-gold)',
    fontSize: 12,
    fontWeight: 600,
    letterSpacing: '0.16em',
    textTransform: 'uppercase',
  },
  headline: {
    fontFamily: 'var(--font-heading)',
    color: '#FFFFFF',
    fontSize: 'clamp(42px, 5.5vw, 72px)',
    fontWeight: 700,
    lineHeight: 1.1,
    marginBottom: 28,
  },
  subhead: {
    fontFamily: 'var(--font-body)',
    color: 'rgba(255,255,255,0.68)',
    fontSize: 18,
    fontWeight: 400,
    lineHeight: 1.7,
    marginBottom: 48,
    maxWidth: 540,
  },
  primaryBtn: {
    fontFamily: 'var(--font-body)',
    background: 'var(--color-gold)',
    color: '#FFFFFF',
    border: 'none',
    fontWeight: 600,
    fontSize: 14,
    letterSpacing: '0.04em',
    padding: '14px 32px',
    height: 'auto',
    borderRadius: 0,
  },
  secondaryBtn: {
    fontFamily: 'var(--font-body)',
    border: '1px solid rgba(255,255,255,0.3)',
    color: 'rgba(255,255,255,0.85)',
    background: 'transparent',
    fontWeight: 500,
    fontSize: 14,
    letterSpacing: '0.04em',
    padding: '14px 32px',
    height: 'auto',
    borderRadius: 0,
  },
  trustItem: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    color: 'rgba(255,255,255,0.55)',
    fontSize: 13,
    fontWeight: 400,
  },
  bottomFade: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 120,
    background: 'linear-gradient(to bottom, transparent, var(--color-cream))',
    pointerEvents: 'none',
  },
};

export default function Hero() {
  return (
    <section style={styles.section}>
      <div style={styles.gridOverlay} />

      <div style={styles.imagePanel} className="hero-image-panel">
        <img
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&h=800&fit=crop&auto=format"
          alt="Modern corporate skyscrapers"
          style={styles.image}
        />
        <div style={styles.imageGradient} />
      </div>

      <div style={{ position: 'relative', zIndex: 10, maxWidth: 1280, margin: '0 auto', padding: '0 48px' }}>
        <div style={{ maxWidth: 680 }}>
          <div style={styles.eyebrow}>
            <div style={styles.eyebrowLine} />
            <span style={styles.eyebrowText}>Global Enterprise Solutions</span>
          </div>

          <h1 style={styles.headline}>
            Transforming{' '}
            <span style={{ color: 'var(--color-gold)', fontStyle: 'italic' }}>complex</span>{' '}
            challenges into lasting advantage
          </h1>

          <p style={styles.subhead}>
            Apex Meridian delivers end-to-end strategic consulting, technology integration,
            and operational excellence for Fortune 500 companies across 40+ countries.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, marginBottom: 64 }}>
            <Button
              type="primary"
              style={styles.primaryBtn}
              icon={<ArrowRightOutlined />}
              href="#contact"
              onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--color-gold-dark)')}
              onMouseLeave={(e) => (e.currentTarget.style.background = 'var(--color-gold)')}
            >
              Get Started
            </Button>
            <Button
              style={styles.secondaryBtn}
              href="#solutions"
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--color-gold)';
                e.currentTarget.style.color = 'var(--color-gold)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.3)';
                e.currentTarget.style.color = 'rgba(255,255,255,0.85)';
              }}
            >
              Explore Solutions
            </Button>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 32 }}>
            {TRUST_INDICATORS.map(({ icon, label }) => (
              <div key={label} style={styles.trustItem}>
                <span style={{ color: 'var(--color-gold)', fontSize: 15, display: 'flex' }}>{icon}</span>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={styles.bottomFade} />
    </section>
  );
}
