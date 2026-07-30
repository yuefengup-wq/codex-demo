import { Row, Col } from 'antd';

const STATS = [
  { value: '$2.4B+', label: 'Client value created', sub: 'over the last 5 years' },
  { value: '340+', label: 'Enterprise engagements', sub: 'across 42 countries' },
  { value: '94%', label: 'Client retention rate', sub: 'industry-leading loyalty' },
  { value: '18 yr', label: 'Average partner tenure', sub: 'deep domain expertise' },
];

export default function Stats() {
  return (
    <section style={{ background: '#0B1C3D', padding: '88px 0' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 48px' }}>
        <Row gutter={[1, 1]}>
          {STATS.map(({ value, label, sub }) => (
            <Col xs={12} lg={6} key={label}>
              <div style={{
                background: '#0B1C3D',
                padding: '48px 24px',
                textAlign: 'center',
                height: '100%',
              }}>
                <div style={{
                  fontFamily: "'Libre Baskerville', serif",
                  color: '#C4922A',
                  fontSize: 'clamp(36px, 4vw, 52px)',
                  fontWeight: 700,
                  lineHeight: 1,
                  marginBottom: 12,
                }}>
                  {value}
                </div>
                <div style={{
                  fontFamily: "'DM Sans', sans-serif",
                  color: '#FFFFFF',
                  fontSize: 15,
                  fontWeight: 600,
                  marginBottom: 6,
                }}>
                  {label}
                </div>
                <div style={{
                  fontFamily: "'DM Sans', sans-serif",
                  color: 'rgba(255,255,255,0.42)',
                  fontSize: 12,
                  fontWeight: 400,
                  letterSpacing: '0.02em',
                }}>
                  {sub}
                </div>
              </div>
            </Col>
          ))}
        </Row>
      </div>
    </section>
  );
}
