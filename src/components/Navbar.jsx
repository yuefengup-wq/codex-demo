import { useState, useEffect } from 'react';
import { Button, Layout } from 'antd';
import { MenuOutlined, CloseOutlined } from '@ant-design/icons';

const { Header } = Layout;

const NAV_LINKS = [
  { label: 'Solutions', href: '#solutions' },
  { label: 'Industries', href: '#industries' },
  { label: 'About', href: '#about' },
  { label: 'Insights', href: '#insights' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const headerStyle = {
    position: 'fixed',
    top: 0,
    zIndex: 1000,
    width: '100%',
    height: 72,
    padding: '0 48px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    background: scrolled ? '#0B1C3D' : 'transparent',
    borderBottom: scrolled ? '1px solid rgba(196,146,42,0.2)' : 'none',
    boxShadow: scrolled ? '0 2px 24px rgba(11,28,61,0.3)' : 'none',
    transition: 'all 0.3s',
  };

  const logoStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    cursor: 'pointer',
  };

  const logoSquare = {
    width: 36,
    height: 36,
    background: '#C4922A',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  };

  const logoText = {
    fontFamily: "'Libre Baskerville', serif",
    color: '#0B1C3D',
    fontWeight: 700,
    fontSize: 18,
    lineHeight: 1,
  };

  const brandText = {
    fontFamily: "'DM Sans', sans-serif",
    color: '#FFFFFF',
    fontWeight: 600,
    fontSize: 17,
    letterSpacing: '0.04em',
    textTransform: 'uppercase',
  };

  const navLinkStyle = {
    fontFamily: "'DM Sans', sans-serif",
    color: 'rgba(255,255,255,0.78)',
    fontSize: 14,
    fontWeight: 500,
    letterSpacing: '0.02em',
    cursor: 'pointer',
    transition: 'color 0.2s',
  };

  return (
    <Header style={headerStyle}>
      <a href="#" style={logoStyle}>
        <div style={logoSquare}>
          <span style={logoText}>A</span>
        </div>
        <span style={brandText}>Apex Meridian</span>
      </a>

      <nav style={{ display: 'flex', alignItems: 'center', gap: 32 }} className="desktop-nav">
        {NAV_LINKS.map((link) => (
          <a
            key={link.label}
            href={link.href}
            style={navLinkStyle}
            onMouseEnter={(e) => (e.target.style.color = '#C4922A')}
            onMouseLeave={(e) => (e.target.style.color = 'rgba(255,255,255,0.78)')}
          >
            {link.label}
          </a>
        ))}
      </nav>

      <div className="desktop-nav">
        <Button
          type="primary"
          href="#contact"
          style={{
            background: '#C4922A',
            borderColor: '#C4922A',
            fontWeight: 600,
            fontSize: 13,
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            height: 42,
            padding: '0 24px',
            borderRadius: 2,
          }}
        >
          Schedule a Call
        </Button>
      </div>

      <Button
        type="text"
        className="mobile-menu-btn"
        icon={menuOpen ? <CloseOutlined /> : <MenuOutlined />}
        onClick={() => setMenuOpen(!menuOpen)}
        style={{ color: '#fff', fontSize: 20 }}
      />

      {menuOpen && (
        <div style={{
          position: 'absolute',
          top: 72,
          left: 0,
          right: 0,
          background: '#0B1C3D',
          borderTop: '1px solid rgba(196,146,42,0.2)',
          padding: '24px 32px',
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
        }}>
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              style={{
                fontFamily: "'DM Sans', sans-serif",
                color: 'rgba(255,255,255,0.8)',
                fontSize: 15,
                fontWeight: 500,
              }}
            >
              {link.label}
            </a>
          ))}
          <Button
            type="primary"
            block
            href="#contact"
            onClick={() => setMenuOpen(false)}
            style={{
              background: '#C4922A',
              borderColor: '#C4922A',
              fontWeight: 600,
              fontSize: 13,
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              height: 42,
              borderRadius: 2,
            }}
          >
            Schedule a Call
          </Button>
        </div>
      )}

      <style>{`
        .desktop-nav { display: flex; }
        .mobile-menu-btn { display: none !important; }
        @media (max-width: 992px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: inline-flex !important; }
        }
      `}</style>
    </Header>
  );
}
