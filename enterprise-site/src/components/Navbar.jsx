import React, { useState, useEffect } from 'react';
import { Layout, Menu, Button, Drawer } from 'antd';
import { MenuOutlined, CloseOutlined } from '@ant-design/icons';

const { Header } = Layout;

const NAV_ITEMS = [
  { key: 'solutions', label: 'Solutions' },
  { key: 'industries', label: 'Industries' },
  { key: 'about', label: 'About' },
  { key: 'insights', label: 'Insights' },
  { key: 'contact', label: 'Contact' },
];

const styles = {
  header: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
    height: 72,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '0 48px',
    background: 'transparent',
    transition: 'all 0.3s',
  },
  headerScrolled: {
    background: 'var(--color-navy)',
    borderBottom: '1px solid rgba(196,146,42,0.2)',
    boxShadow: '0 2px 24px rgba(11,28,61,0.3)',
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    textDecoration: 'none',
  },
  logoIcon: {
    width: 36,
    height: 36,
    background: 'var(--color-gold)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: 'var(--font-heading)',
    color: 'var(--color-navy)',
    fontWeight: 700,
    fontSize: 18,
    lineHeight: 1,
  },
  logoText: {
    fontFamily: 'var(--font-body)',
    color: '#FFFFFF',
    fontWeight: 600,
    fontSize: 17,
    letterSpacing: '0.04em',
    textTransform: 'uppercase',
  },
  navLink: {
    display: 'inline-block',
    fontFamily: 'var(--font-body)',
    color: 'rgba(255,255,255,0.78)',
    fontSize: 14,
    fontWeight: 500,
    letterSpacing: '0.02em',
    textDecoration: 'none',
    padding: '0 16px',
    transition: 'color 0.2s',
  },
  cta: {
    fontFamily: 'var(--font-body)',
    background: 'var(--color-gold)',
    color: '#FFFFFF',
    border: 'none',
    fontWeight: 600,
    fontSize: 13,
    letterSpacing: '0.06em',
    textTransform: 'uppercase',
    padding: '10px 24px',
    height: 'auto',
    borderRadius: 0,
  },
};

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const headerStyle = {
    ...styles.header,
    ...(scrolled ? styles.headerScrolled : {}),
  };

  return (
    <Header style={headerStyle}>
      <a href="#" style={styles.logo}>
        <div style={styles.logoIcon}>A</div>
        <span style={styles.logoText}>Apex Meridian</span>
      </a>

      <nav style={{ display: 'flex', alignItems: 'center', gap: 8 }} className="desktop-nav">
        {NAV_ITEMS.map((item) => (
          <a
            key={item.key}
            href={`#${item.key}`}
            style={styles.navLink}
            onMouseEnter={(e) => (e.target.style.color = 'var(--color-gold)')}
            onMouseLeave={(e) => (e.target.style.color = 'rgba(255,255,255,0.78)')}
          >
            {item.label}
          </a>
        ))}
      </nav>

      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }} className="desktop-nav">
        <Button
          type="primary"
          style={styles.cta}
          href="#contact"
          onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--color-gold-dark)')}
          onMouseLeave={(e) => (e.currentTarget.style.background = 'var(--color-gold)')}
        >
          Schedule a Call
        </Button>
      </div>

      <Button
        type="text"
        icon={drawerOpen ? <CloseOutlined /> : <MenuOutlined />}
        style={{ color: '#FFFFFF', display: 'none' }}
        className="mobile-menu-btn"
        onClick={() => setDrawerOpen(!drawerOpen)}
      />

      <Drawer
        placement="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        width={280}
        styles={{
          body: { background: 'var(--color-navy)', padding: 24 },
          header: { display: 'none' },
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {NAV_ITEMS.map((item) => (
            <a
              key={item.key}
              href={`#${item.key}`}
              style={{ ...styles.navLink, fontSize: 16 }}
              onClick={() => setDrawerOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <Button
            type="primary"
            style={{ ...styles.cta, width: '100%', marginTop: 8 }}
            href="#contact"
            onClick={() => setDrawerOpen(false)}
          >
            Schedule a Call
          </Button>
        </div>
      </Drawer>
    </Header>
  );
}
