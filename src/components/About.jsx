import { Button, Typography } from 'antd';
import { CheckCircleOutlined } from '@ant-design/icons';

const { Title, Text, Paragraph } = Typography;

const ABOUT_IMAGE = 'https://images.unsplash.com/photo-1573164574511-73c773193279?w=800&h=900&fit=crop&auto=format';

const DIFFERENTIATORS = [
  'Embedded delivery teams — not just slide decks and recommendations',
  'Proprietary performance benchmarking across 180+ industries',
  'Full P&L accountability on all transformation programs',
  'Active board advisory relationships at 60+ global enterprises',
  'Multilingual teams across every major economic region',
];

export default function About() {
  return (
    <section id="about" style={{ background: '#F7F6F2', padding: '100px 0' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 48px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'center' }} className="about-grid">
          {/* Image column */}
          <div style={{ position: 'relative' }}>
            <div style={{
              position: 'absolute',
              top: 24,
              left: 24,
              right: -24,
              bottom: -24,
              background: '#0B1C3D',
              zIndex: 0,
            }} />
            <img
              src={ABOUT_IMAGE}
              alt="Apex Meridian partners meeting"
              style={{
                width: '100%',
                height: 520,
                objectFit: 'cover',
                position: 'relative',
                zIndex: 1,
              }}
            />
            {/* Floating badge */}
            <div style={{
              position: 'absolute',
              bottom: 36,
              right: -12,
              background: '#C4922A',
              color: '#FFFFFF',
              padding: '20px 28px',
              zIndex: 2,
              minWidth: 180,
            }}>
              <div style={{
                fontFamily: "'Libre Baskerville', serif",
                fontSize: 32,
                fontWeight: 700,
                lineHeight: 1,
                marginBottom: 4,
              }}>
                18+
              </div>
              <div style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 12,
                fontWeight: 500,
                letterSpacing: '0.04em',
                opacity: 0.88,
              }}>
                Years of enterprise excellence
              </div>
            </div>
          </div>

          {/* Content column */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
              <div style={{ width: 32, height: 2, background: '#C4922A' }} />
              <Text style={{
                fontFamily: "'DM Sans', sans-serif",
                color: '#C4922A',
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
              }}>
                Why Apex Meridian
              </Text>
            </div>

            <h2 style={{
              fontFamily: "'Libre Baskerville', serif",
              color: '#0B1C3D',
              fontSize: 'clamp(30px, 3.5vw, 44px)',
              fontWeight: 700,
              lineHeight: 1.15,
              marginBottom: 20,
              marginTop: 0,
            }}>
              We don't advise from the outside. We build from within.
            </h2>

            <p style={{
              fontFamily: "'DM Sans', sans-serif",
              color: '#6B7280',
              fontSize: 16,
              lineHeight: 1.75,
              marginBottom: 36,
            }}>
              Since 2006, Apex Meridian has partnered with the world's most complex
              organizations to solve problems that matter. We embed our senior principals
              alongside your teams, take accountability for results, and measure our success
              by the sustainable value we create — not the hours we bill.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 40 }}>
              {DIFFERENTIATORS.map((item) => (
                <div key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                  <CheckCircleOutlined style={{ color: '#C4922A', fontSize: 17, marginTop: 2, flexShrink: 0 }} />
                  <span style={{
                    fontFamily: "'DM Sans', sans-serif",
                    color: '#374151',
                    fontSize: 14,
                    lineHeight: 1.6,
                  }}>
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <Button
              type="primary"
              size="large"
              href="#contact"
              style={{
                background: '#0B1C3D',
                borderColor: '#0B1C3D',
                fontWeight: 600,
                fontSize: 13,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                height: 48,
                padding: '0 32px',
                borderRadius: 2,
              }}
            >
              Meet our leadership
            </Button>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 992px) {
          .about-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  );
}
