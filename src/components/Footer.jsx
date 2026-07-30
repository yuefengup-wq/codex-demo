import { Typography } from 'antd';
import { LinkedinOutlined, TwitterOutlined, GlobalOutlined } from '@ant-design/icons';

const { Title, Text } = Typography;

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

const SOCIAL_LINKS = [
  { icon: <LinkedinOutlined />, label: 'LinkedIn' },
  { icon: <TwitterOutlined />, label: 'Twitter' },
  { icon: <GlobalOutlined />, label: 'Global' },
];

export default function Footer() {
  return (
    <footer style={{ background: '#07132B', color: '#FFFFFF' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '64px 48px' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr',
          gap: 48,
        }} className="footer-grid">
          {/* Brand column */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
              <div style={{
                width: 36,
                height: 36,
                background: '#C4922A',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <span style={{
                  fontFamily: "'Libre Baskerville', serif",
                  color: '#07132B',
                  fontWeight: 700,
                  fontSize: 17,
                }}>
                  A
                </span>
              </div>
              <span style={{
                fontFamily: "'DM Sans', sans-serif",
                color: '#FFFFFF',
                fontWeight: 600,
                fontSize: 15,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
              }}>
                Apex Meridian
              </span>
            </div>

            <p style={{
              fontFamily: "'DM Sans', sans-serif",
              color: 'rgba(255,255,255,0.45)',
              fontSize: 13,
              lineHeight: 1.75,
              marginBottom: 20,
            }}>
              Strategic consulting and enterprise transformation since 2006. Trusted by 340+ companies across 42 countries.
            </p>

            <div style={{ display: 'flex', gap: 12 }}>
              {SOCIAL_LINKS.map(({ icon, label }) => (
                <button
                  key={label}
                  aria-label={label}
                  style={{
                    width: 34,
                    height: 34,
                    border: '1px solid rgba(255,255,255,0.15)',
                    background: 'transparent',
                    color: 'rgba(255,255,255,0.45)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    fontSize: 14,
                    transition: 'all 0.2s',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = '#C4922A';
                    e.currentTarget.style.color = '#C4922A';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)';
                    e.currentTarget.style.color = 'rgba(255,255,255,0.45)';
                  }}
                >
                  {icon}
                </button>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([category, links]) => (
            <div key={category}>
              <div style={{
                fontFamily: "'DM Sans', sans-serif",
                color: '#FFFFFF',
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                marginBottom: 16,
              }}>
                {category}
              </div>
              <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      style={{
                        fontFamily: "'DM Sans', sans-serif",
                        color: 'rgba(255,255,255,0.45)',
                        fontSize: 13,
                        textDecoration: 'none',
                        transition: 'color 0.2s',
                      }}
                      onMouseEnter={(e) => (e.target.style.color = '#C4922A')}
                      onMouseLeave={(e) => (e.target.style.color = 'rgba(255,255,255,0.45)')}
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Global offices */}
        <div style={{
          borderTop: '1px solid rgba(255,255,255,0.08)',
          marginTop: 56,
          paddingTop: 40,
        }}>
          <div style={{
            fontFamily: "'DM Sans', sans-serif",
            color: 'rgba(255,255,255,0.35)',
            fontSize: 11,
            fontWeight: 600,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            marginBottom: 16,
          }}>
            Global Offices
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 32 }}>
            {OFFICES.map(({ city, address }) => (
              <div key={city}>
                <span style={{ fontFamily: "'DM Sans', sans-serif", color: 'rgba(255,255,255,0.65)', fontSize: 13, fontWeight: 600 }}>
                  {city}
                </span>
                <span style={{ fontFamily: "'DM Sans', sans-serif", color: 'rgba(255,255,255,0.3)', fontSize: 13, marginLeft: 6 }}>
                  {address}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', padding: '20px 0' }}>
        <div style={{
          maxWidth: 1280,
          margin: '0 auto',
          padding: '0 48px',
          display: 'flex',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 12,
        }}>
          <span style={{ fontFamily: "'DM Sans', sans-serif", color: 'rgba(255,255,255,0.25)', fontSize: 12 }}>
            © 2026 Apex Meridian Group. All rights reserved.
          </span>
          <span style={{ fontFamily: "'DM Sans', sans-serif", color: 'rgba(255,255,255,0.18)', fontSize: 12 }}>
            ISO 27001 · SOC 2 Type II · GDPR Compliant
          </span>
        </div>
      </div>

      <style>{`
        @media (max-width: 992px) {
          .footer-grid { grid-template-columns: 1fr 1fr; }
        }
        @media (max-width: 576px) {
          .footer-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </footer>
  );
}
