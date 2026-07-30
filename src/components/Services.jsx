import { Row, Col, Card, Typography, Tag } from 'antd';
import { BarChart3, Cpu, Globe2, Shield, Users, Zap } from 'lucide-react';

const { Title, Text, Paragraph } = Typography;

const SERVICES = [
  {
    icon: BarChart3,
    title: 'Strategic Advisory',
    description:
      'We partner with executive leadership to develop long-horizon strategies that create defensible market positions and sustainable growth frameworks.',
    tags: ['M&A Strategy', 'Market Entry', 'Portfolio Optimization'],
  },
  {
    icon: Cpu,
    title: 'Digital Transformation',
    description:
      'End-to-end technology modernization programs — from legacy system migration to AI-enabled operations — delivered with precision and zero operational disruption.',
    tags: ['AI Integration', 'Cloud Migration', 'Process Automation'],
  },
  {
    icon: Globe2,
    title: 'Global Operations',
    description:
      'Supply chain redesign, international expansion, and regulatory navigation across 40+ jurisdictions. We make global complexity manageable.',
    tags: ['Supply Chain', 'Regulatory Compliance', 'Market Expansion'],
  },
  {
    icon: Shield,
    title: 'Risk & Compliance',
    description:
      'Proactive risk architecture and governance frameworks that protect enterprise value while enabling agile decision-making at every organizational level.',
    tags: ['Risk Modeling', 'ESG Compliance', 'Governance'],
  },
  {
    icon: Users,
    title: 'Talent & Organization',
    description:
      'Workforce transformation, leadership development, and organizational redesign built on behavioral science and decades of enterprise implementation.',
    tags: ['Leadership', 'Change Management', 'Culture'],
  },
  {
    icon: Zap,
    title: 'Performance Excellence',
    description:
      'Operational diagnostics and continuous improvement programs that consistently deliver 15–25% efficiency gains within the first operating year.',
    tags: ['Lean Operations', 'KPI Architecture', 'Cost Optimization'],
  },
];

export default function Services() {
  return (
    <section id="solutions" style={{ background: '#F7F6F2', padding: '100px 0' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 48px' }}>
        {/* Section header */}
        <div style={{ marginBottom: 64 }}>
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
              Our Solutions
            </Text>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: 24 }}>
            <h2 style={{
              fontFamily: "'Libre Baskerville', serif",
              color: '#0B1C3D',
              fontSize: 'clamp(32px, 4vw, 48px)',
              fontWeight: 700,
              lineHeight: 1.15,
              maxWidth: 480,
              margin: 0,
            }}>
              Comprehensive capabilities for every challenge
            </h2>
            <p style={{
              fontFamily: "'DM Sans', sans-serif",
              color: '#6B7280',
              fontSize: 15,
              lineHeight: 1.7,
              maxWidth: 380,
              margin: 0,
            }}>
              From strategy to execution, we bring the full spectrum of enterprise capabilities under one trusted partnership.
            </p>
          </div>
        </div>

        <Row gutter={[1, 1]}>
          {SERVICES.map(({ icon: Icon, title, description, tags }) => (
            <Col xs={24} md={12} lg={8} key={title}>
              <div
                style={{
                  background: '#FFFFFF',
                  padding: '40px 36px',
                  height: '100%',
                  transition: 'background 0.25s',
                  cursor: 'default',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = '#F7F6F2')}
                onMouseLeave={(e) => (e.currentTarget.style.background = '#FFFFFF')}
              >
                <div style={{
                  width: 44,
                  height: 44,
                  background: '#F7F6F2',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: 24,
                }}>
                  <Icon size={20} color="#C4922A" />
                </div>

                <h3 style={{
                  fontFamily: "'Libre Baskerville', serif",
                  color: '#0B1C3D',
                  fontSize: 20,
                  fontWeight: 700,
                  marginBottom: 14,
                  lineHeight: 1.25,
                  marginTop: 0,
                }}>
                  {title}
                </h3>

                <p style={{
                  fontFamily: "'DM Sans', sans-serif",
                  color: '#6B7280',
                  fontSize: 14,
                  lineHeight: 1.75,
                  marginBottom: 24,
                }}>
                  {description}
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      style={{
                        fontFamily: "'DM Sans', sans-serif",
                        background: 'rgba(11,28,61,0.06)',
                        color: '#0B1C3D',
                        fontSize: 11,
                        fontWeight: 600,
                        letterSpacing: '0.06em',
                        textTransform: 'uppercase',
                        padding: '4px 10px',
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Col>
          ))}
        </Row>
      </div>
    </section>
  );
}
