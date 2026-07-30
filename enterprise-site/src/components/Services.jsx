import React from 'react';
import { Row, Col, Card, Tag } from 'antd';
import { BarChartOutlined, CloudOutlined, GlobalOutlined, SafetyCertificateOutlined, TeamOutlined, ThunderboltOutlined } from '@ant-design/icons';

const SERVICES = [
  {
    icon: <BarChartOutlined />,
    title: 'Strategic Advisory',
    description: 'We partner with executive leadership to develop long-horizon strategies that create defensible market positions and sustainable growth frameworks.',
    tags: ['M&A Strategy', 'Market Entry', 'Portfolio Optimization'],
  },
  {
    icon: <CloudOutlined />,
    title: 'Digital Transformation',
    description: 'End-to-end technology modernization programs — from legacy system migration to AI-enabled operations — delivered with precision and zero operational disruption.',
    tags: ['AI Integration', 'Cloud Migration', 'Process Automation'],
  },
  {
    icon: <GlobalOutlined />,
    title: 'Global Operations',
    description: 'Supply chain redesign, international expansion, and regulatory navigation across 40+ jurisdictions. We make global complexity manageable.',
    tags: ['Supply Chain', 'Regulatory Compliance', 'Market Expansion'],
  },
  {
    icon: <SafetyCertificateOutlined />,
    title: 'Risk & Compliance',
    description: 'Proactive risk architecture and governance frameworks that protect enterprise value while enabling agile decision-making at every organizational level.',
    tags: ['Risk Modeling', 'ESG Compliance', 'Governance'],
  },
  {
    icon: <TeamOutlined />,
    title: 'Talent & Organization',
    description: 'Workforce transformation, leadership development, and organizational redesign built on behavioral science and decades of enterprise implementation.',
    tags: ['Leadership', 'Change Management', 'Culture'],
  },
  {
    icon: <ThunderboltOutlined />,
    title: 'Performance Excellence',
    description: 'Operational diagnostics and continuous improvement programs that consistently deliver 15–25% efficiency gains within the first operating year.',
    tags: ['Lean Operations', 'KPI Architecture', 'Cost Optimization'],
  },
];

export default function Services() {
  return (
    <section id="solutions" style={{ background: 'var(--color-cream)', padding: '100px 0' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 48px' }}>
        <div style={{ marginBottom: 64 }}>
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
              Our Solutions
            </span>
          </div>
          <Row justify="space-between" align="bottom" gutter={[24, 24]}>
            <Col xs={24} lg={14}>
              <h2
                style={{
                  fontFamily: 'var(--font-heading)',
                  color: 'var(--color-navy)',
                  fontSize: 'clamp(32px, 4vw, 48px)',
                  fontWeight: 700,
                  lineHeight: 1.15,
                  maxWidth: 480,
                  margin: 0,
                }}
              >
                Comprehensive capabilities for every challenge
              </h2>
            </Col>
            <Col xs={24} lg={10}>
              <p
                style={{
                  fontFamily: 'var(--font-body)',
                  color: 'var(--color-gray-400)',
                  fontSize: 15,
                  lineHeight: 1.7,
                  margin: 0,
                }}
              >
                From strategy to execution, we bring the full spectrum of enterprise capabilities under one trusted partnership.
              </p>
            </Col>
          </Row>
        </div>

        <Row gutter={[0, 0]}>
          {SERVICES.map(({ icon, title, description, tags }) => (
            <Col key={title} xs={24} md={12} lg={8}>
              <Card
                bordered={false}
                style={{
                  borderRadius: 0,
                  border: '1px solid rgba(11,28,61,0.1)',
                  margin: '-1px 0 0 -1px',
                }}
                styles={{ body: { padding: '40px 36px' } }}
                onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--color-cream)')}
                onMouseLeave={(e) => (e.currentTarget.style.background = 'var(--color-white)')}
              >
                <div
                  style={{
                    width: 44,
                    height: 44,
                    background: 'var(--color-cream)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: 24,
                    color: 'var(--color-gold)',
                    fontSize: 20,
                  }}
                >
                  {icon}
                </div>
                <h3
                  style={{
                    fontFamily: 'var(--font-heading)',
                    color: 'var(--color-navy)',
                    fontSize: 20,
                    fontWeight: 700,
                    marginBottom: 14,
                    lineHeight: 1.25,
                  }}
                >
                  {title}
                </h3>
                <p
                  style={{
                    fontFamily: 'var(--font-body)',
                    color: 'var(--color-gray-400)',
                    fontSize: 14,
                    lineHeight: 1.75,
                    marginBottom: 24,
                  }}
                >
                  {description}
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {tags.map((tag) => (
                    <Tag
                      key={tag}
                      style={{
                        fontFamily: 'var(--font-body)',
                        background: 'rgba(11,28,61,0.06)',
                        color: 'var(--color-navy)',
                        fontSize: 11,
                        fontWeight: 600,
                        letterSpacing: '0.06em',
                        textTransform: 'uppercase',
                        border: 'none',
                        borderRadius: 0,
                        padding: '4px 10px',
                        margin: 0,
                      }}
                    >
                      {tag}
                    </Tag>
                  ))}
                </div>
              </Card>
            </Col>
          ))}
        </Row>
      </div>
    </section>
  );
}
