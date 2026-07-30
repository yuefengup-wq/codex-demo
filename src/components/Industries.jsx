import { Row, Col, Typography } from 'antd';

const { Title, Text, Paragraph } = Typography;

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
    <section id="industries" style={{ background: '#0B1C3D', padding: '88px 0' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 48px' }}>
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          gap: 32,
          marginBottom: 56,
        }}>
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
                Industry Expertise
              </Text>
            </div>
            <h2 style={{
              fontFamily: "'Libre Baskerville', serif",
              color: '#FFFFFF',
              fontSize: 'clamp(28px, 3.5vw, 42px)',
              fontWeight: 700,
              lineHeight: 1.15,
              maxWidth: 420,
              margin: 0,
            }}>
              Deep sector knowledge. Proven at scale.
            </h2>
          </div>
          <p style={{
            fontFamily: "'DM Sans', sans-serif",
            color: 'rgba(255,255,255,0.55)',
            fontSize: 14,
            lineHeight: 1.7,
            maxWidth: 320,
            margin: 0,
          }}>
            Our principals average 22 years of industry experience in their respective sectors — not generalist consultants wearing industry labels.
          </p>
        </div>

        <Row gutter={[1, 1]} style={{ background: 'rgba(196,146,42,0.1)' }}>
          {INDUSTRIES.map(({ name, count }) => (
            <Col xs={24} sm={12} lg={6} key={name}>
              <div
                style={{
                  background: '#0B1C3D',
                  padding: '28px 24px',
                  borderBottom: '2px solid transparent',
                  transition: 'all 0.2s',
                  cursor: 'default',
                  height: '100%',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = '#0d2148';
                  e.currentTarget.style.borderBottomColor = '#C4922A';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = '#0B1C3D';
                  e.currentTarget.style.borderBottomColor = 'transparent';
                }}
              >
                <div style={{
                  fontFamily: "'DM Sans', sans-serif",
                  color: '#FFFFFF',
                  fontSize: 15,
                  fontWeight: 600,
                  marginBottom: 6,
                  lineHeight: 1.3,
                }}>
                  {name}
                </div>
                <div style={{
                  fontFamily: "'DM Sans', sans-serif",
                  color: 'rgba(196,146,42,0.7)',
                  fontSize: 12,
                  fontWeight: 500,
                  letterSpacing: '0.04em',
                }}>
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
