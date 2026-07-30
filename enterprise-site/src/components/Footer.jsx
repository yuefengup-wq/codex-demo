import React from 'react';
import { Row, Col } from 'antd';
import { LinkedinOutlined, TwitterOutlined, GlobalOutlined } from '@ant-design/icons';

const FOOTER_LINKS = {
  Services: ['Strategic Advisory', 'Digital Transformation', 'Global Operations', 'Risk & Compliance', 'Talent & Organization', 'Performance Excellence'],
  Company: ['About Us', 'Leadership Team', 'Careers', 'Press & Media', 'Sustainability', 'Partner Program'],
  Insights: ['Research Reports', 'Case Studies', 'Webinars', 'White Papers', 'Podcast', 'Newsletter'],
  Legal: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Whistleblower Policy'],
};

const OFFICES = [
  { city: 'Boston', address: 'One Financial Center' },
  { city: 'London', address: 'Canary Wharf, E14' },
  { city: 'Singapore', address: 'Marina Bay Financial Centre' },
  { city: 'Dubai', address: 'DIFC, Gate District' },
];

const SOCIALS = [
  { icon: <LinkedinOutlined />, label: 'LinkedIn' },
  { icon: <TwitterOutlined />, label: 'Twitter' },
  { icon: <GlobalOutlined />, label: 'Global' },
];

export default function Footer() {
  return (
    <footer style={{ background: 'var(--color-navy-dark)', color: '#FFFFFF' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '64px 48px' }}>
        <Row gutter={[48, 48]}>
          <Col xs={24} lg={6}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
              <div
                style={{
                  width: 36,
                  height: 36,
                  background: 'var(--color-gold)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <span style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-navy-dark)', fontWeight: 700, fontSize: 17 }}>
                  A
                </span>
              </div>
              <span
                style={{
                  fontFamily: 'var(--font-body)',
                  color: '#FFFFFF',
                  fontWeight: 600,
                  fontSize: 15,
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                }}
              >
                Apex Meridian
              </span>
            </div>

            <p
              style={{
                fontFamily: 'var(--font-body)',
                color: 'rgba(255,255,255,0.45)',
                fontSize: 13,
                lineHeight: 1.75,
                marginBottom: 20,
              }}
            >
              Strategic consulting and enterprise transformation since 2006. Trusted by 340+ companies across 42 countries.
            </p>

            <div style={{ display: 'flex', gap: 12 }}>
              {SOCIALS.map(({ icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  style={{
                    width: 34,
                    height: 34,
                    border: '1px solid rgba(255,255,255,0.15)',
                    color: 'rgba(255,255,255,0.45)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 14,
                    transition: 'all 0.2s',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'var(--color-gold)';
                    e.currentTarget.style.color = 'var(--color-gold)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)';
                    e.currentTarget.style.color = 'rgba(255,255,255,0.45)';
                  }}
                >
                  {icon}
                </a>
              ))}
            </div>
          </Col>

          {Object.entries(FOOTER_LINKS).map(([category, links], idx) => (
            <Col key={category} xs={12} sm={6} lg={idx === 0 ? 4 : idx === 1 ? 5 : idx === 2 ? 5 : 4}>
              <div
                style={{
                  fontFamily: 'var(--font-body)',
                  color: '#FFFFFF',
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  marginBottom: 16,
                }}
              >
                {category}
              </div>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {links.map((link) => (
                  <li key={link} style={{ marginBottom: 10 }}>
                    <a
                      href="#"
                      style={{
                        fontFamily: 'var(--font-body)',
                        color: 'rgba(255,255,255,0.45)',
                        fontSize: 13,
                        textDecoration: 'none',
                        transition: 'color 0.2s',
                      }}
                      onMouseEnter={(e) => (e.target.style.color = 'var(--color-gold)')}
                      onMouseLeave={(e) => (e.target.style.color = 'rgba(255,255,255,0.45)')}
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </Col>
          ))}
        </Row>

        <div
          style={{
            borderTop: '1px solid rgba(255,255,255,0.08)',
            marginTop: 56,
            paddingTop: 40,
          }}
        >
          <div
            style={{
              fontFamily: 'var(--font-body)',
              color: 'rgba(255,255,255,0.35)',
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              marginBottom: 16,
            }}
          >
            Global Offices
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 32 }}>
            {OFFICES.map(({ city, address }) => (
              <div key={city}>
                <span style={{ fontFamily: 'var(--font-body)', color: 'rgba(255,255,255,0.65)', fontSize: 13, fontWeight: 600 }}>
                  {city}
                </span>
                <span style={{ fontFamily: 'var(--font-body)', color: 'rgba(255,255,255,0.3)', fontSize: 13, marginLeft: 6 }}>
                  {address}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', padding: '20px 0' }}>
        <div
          style={{
            maxWidth: 1280,
            margin: '0 auto',
            padding: '0 48px',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 12,
          }}
        >
          <span style={{ fontFamily: 'var(--font-body)', color: 'rgba(255,255,255,0.25)', fontSize: 12 }}>
            &copy; 2026 Apex Meridian Group. All rights reserved.
          </span>
          <span style={{ fontFamily: 'var(--font-body)', color: 'rgba(255,255,255,0.18)', fontSize: 12 }}>
            ISO 27001 &middot; SOC 2 Type II &middot; GDPR Compliant
          </span>
        </div>
      </div>
    </footer>
  );
}
