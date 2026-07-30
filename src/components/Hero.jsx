import { Button, Row, Col, Typography } from 'antd';
import { ArrowRightOutlined } from '@ant-design/icons';
import { TrendingUp, Shield, Globe } from 'lucide-react';

const { Title, Text } = Typography;

const HERO_IMAGE = 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&h=800&fit=crop&auto=format';

const TRUST_INDICATORS = [
  { icon: TrendingUp, label: '22% avg. revenue growth' },
  { icon: Shield, label: 'ISO 27001 certified' },
  { icon: Globe, label: 'Operations in 42 countries' },
];

export default function Hero() {
  return (
    <section style={{
      background: '#0B1C3D',
      minHeight: '100vh',
      position: 'relative',
      overflow: 'hidden',
      display: 'flex',
      alignItems: 'center',
    }}>
      {/* Grid overlay */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: 'linear-gradient(rgba(196,146,42,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(196,146,42,0.04) 1px, transparent 1px)',
        backgroundSize: '60px 60px',
        pointerEvents: 'none',
      }} />

      {/* Right image panel */}
      <div style={{
        position: 'absolute',
        right: 0,
        top: 0,
        bottom: 0,
        width: '42%',
        overflow: 'hidden',
      }} className="hero-image-panel">
        <img
          src={HERO_IMAGE}
          alt="Modern corporate skyscrapers"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center',
            opacity: 0.35,
          }}
        />
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to right, #0B1C3D 0%, transparent 50%)',
        }} />
      </div>

      <div style={{
        maxWidth: 1280,
        margin: '0 auto',
        padding: '160px 48px 120px',
        position: 'relative',
        zIndex: 10,
        width: '100%',
      }}>
        <div style={{ maxWidth: 680 }}>
          {/* Eyebrow */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 32 }}>
            <div style={{ width: 40, height: 2, background: '#C4922A' }} />
            <Text style={{
              fontFamily: "'DM Sans', sans-serif",
              color: '#C4922A',
              fontSize: 12,
              fontWeight: 600,
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
            }}>
              Global Enterprise Solutions
            </Text>
          </div>

          {/* Headline */}
          <h1 style={{
            fontFamily: "'Libre Baskerville', serif",
            color: '#FFFFFF',
            fontSize: 'clamp(42px, 5.5vw, 72px)',
            fontWeight: 700,
            lineHeight: 1.1,
            marginBottom: 28,
          }}>
            Transforming{' '}
            <span style={{ color: '#C4922A', fontStyle: 'italic' }}>complex</span>{' '}
            challenges into lasting advantage
          </h1>

          {/* Subhead */}
          <p style={{
            fontFamily: "'DM Sans', sans-serif",
            color: 'rgba(255,255,255,0.68)',
            fontSize: 18,
            fontWeight: 400,
            lineHeight: 1.7,
            marginBottom: 48,
            maxWidth: 540,
          }}>
            Apex Meridian delivers end-to-end strategic consulting, technology integration,
            and operational excellence for Fortune 500 companies across 40+ countries.
          </p>

          {/* CTAs */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, marginBottom: 64 }}>
            <Button
              type="primary"
              size="large"
              href="#contact"
              icon={<ArrowRightOutlined />}
              style={{
                background: '#C4922A',
                borderColor: '#C4922A',
                fontWeight: 600,
                fontSize: 14,
                letterSpacing: '0.04em',
                height: 50,
                padding: '0 32px',
                borderRadius: 2,
              }}
            >
              Get Started
            </Button>
            <Button
              size="large"
              ghost
              href="#solutions"
              style={{
                borderColor: 'rgba(255,255,255,0.3)',
                color: 'rgba(255,255,255,0.85)',
                fontWeight: 500,
                fontSize: 14,
                letterSpacing: '0.04em',
                height: 50,
                padding: '0 32px',
                borderRadius: 2,
              }}
            >
              Explore Solutions
            </Button>
          </div>

          {/* Trust indicators */}
          <Row gutter={32}>
            {TRUST_INDICATORS.map(({ icon: Icon, label }) => (
              <Col key={label}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Icon size={15} color="#C4922A" />
                  <Text style={{
                    fontFamily: "'DM Sans', sans-serif",
                    color: 'rgba(255,255,255,0.55)',
                    fontSize: 13,
                  }}>
                    {label}
                  </Text>
                </div>
              </Col>
            ))}
          </Row>
        </div>
      </div>

      {/* Bottom fade */}
      <div style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: 120,
        background: 'linear-gradient(to bottom, transparent, #F7F6F2)',
        pointerEvents: 'none',
      }} />

      <style>{`
        @media (max-width: 992px) {
          .hero-image-panel { display: none; }
        }
      `}</style>
    </section>
  );
}
