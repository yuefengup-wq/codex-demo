import { useState } from 'react';
import { Button, Input, Select, Typography } from 'antd';
import { ArrowRightOutlined, EnvironmentOutlined, PhoneOutlined, MailOutlined } from '@ant-design/icons';

const { Title, Text, Paragraph } = Typography;
const { TextArea } = Input;

const CONTACT_INFO = [
  { icon: <EnvironmentOutlined />, label: 'Headquarters', value: 'One Financial Center, Boston, MA 02111' },
  { icon: <PhoneOutlined />, label: 'Direct line', value: '+1 (617) 420-8800' },
  { icon: <MailOutlined />, label: 'Enquiries', value: 'principals@apexmeridian.com' },
];

export default function ContactCTA() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    company: '',
    email: '',
    message: '',
    interest: undefined,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inputStyle = {
    fontFamily: "'DM Sans', sans-serif",
    background: 'rgba(255,255,255,0.07)',
    borderColor: 'rgba(255,255,255,0.15)',
    color: '#FFFFFF',
    borderRadius: 2,
    height: 46,
  };

  return (
    <section id="contact" style={{ background: '#0B1C3D', padding: '100px 0' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 48px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64 }} className="contact-grid">
          {/* Left: content */}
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
                Start a Conversation
              </Text>
            </div>

            <h2 style={{
              fontFamily: "'Libre Baskerville', serif",
              color: '#FFFFFF',
              fontSize: 'clamp(28px, 3.5vw, 44px)',
              fontWeight: 700,
              lineHeight: 1.15,
              marginBottom: 20,
              marginTop: 0,
            }}>
              Your next transformation starts with a conversation
            </h2>

            <p style={{
              fontFamily: "'DM Sans', sans-serif",
              color: 'rgba(255,255,255,0.6)',
              fontSize: 15,
              lineHeight: 1.75,
              marginBottom: 48,
            }}>
              Speak directly with one of our senior principals — no junior consultants,
              no sales team. We'll discuss your situation candidly and tell you honestly
              whether and how we can help.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              {CONTACT_INFO.map(({ icon, label, value }) => (
                <div key={label} style={{ display: 'flex', alignItems: 'flex-start', gap: 16 }}>
                  <div style={{
                    width: 38,
                    height: 38,
                    border: '1px solid rgba(196,146,42,0.3)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    color: '#C4922A',
                    fontSize: 15,
                  }}>
                    {icon}
                  </div>
                  <div>
                    <div style={{
                      fontFamily: "'DM Sans', sans-serif",
                      color: 'rgba(255,255,255,0.4)',
                      fontSize: 11,
                      fontWeight: 600,
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      marginBottom: 2,
                    }}>
                      {label}
                    </div>
                    <div style={{
                      fontFamily: "'DM Sans', sans-serif",
                      color: 'rgba(255,255,255,0.82)',
                      fontSize: 14,
                    }}>
                      {value}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: form */}
          <div style={{ background: 'rgba(255,255,255,0.04)', padding: '44px 40px' }}>
            {submitted ? (
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: 360,
                textAlign: 'center',
                gap: 20,
              }}>
                <div style={{
                  width: 56,
                  height: 56,
                  background: '#C4922A',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                  <ArrowRightOutlined style={{ color: '#FFFFFF', fontSize: 24 }} />
                </div>
                <h3 style={{
                  fontFamily: "'Libre Baskerville', serif",
                  color: '#FFFFFF',
                  fontSize: 22,
                  fontWeight: 700,
                  margin: 0,
                }}>
                  Message received
                </h3>
                <p style={{
                  fontFamily: "'DM Sans', sans-serif",
                  color: 'rgba(255,255,255,0.6)',
                  fontSize: 14,
                  lineHeight: 1.7,
                  margin: 0,
                }}>
                  A senior principal will contact you within one business day.
                  We look forward to the conversation.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                  <div>
                    <label style={labelStyle}>Full Name</label>
                    <Input
                      required
                      placeholder="Jane Smith"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      style={inputStyle}
                    />
                  </div>
                  <div>
                    <label style={labelStyle}>Company</label>
                    <Input
                      required
                      placeholder="Acme Corporation"
                      value={form.company}
                      onChange={(e) => setForm({ ...form, company: e.target.value })}
                      style={inputStyle}
                    />
                  </div>
                </div>

                <div style={{ marginTop: 16 }}>
                  <label style={labelStyle}>Business Email</label>
                  <Input
                    type="email"
                    required
                    placeholder="jane@company.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    style={inputStyle}
                  />
                </div>

                <div style={{ marginTop: 16 }}>
                  <label style={labelStyle}>Area of Interest</label>
                  <Select
                    value={form.interest}
                    onChange={(val) => setForm({ ...form, interest: val })}
                    placeholder="Select a service area"
                    style={{ ...inputStyle, width: '100%' }}
                    popupMatchSelectWidth
                    options={[
                      { value: 'strategy', label: 'Strategic Advisory' },
                      { value: 'digital', label: 'Digital Transformation' },
                      { value: 'operations', label: 'Global Operations' },
                      { value: 'risk', label: 'Risk & Compliance' },
                      { value: 'talent', label: 'Talent & Organization' },
                      { value: 'performance', label: 'Performance Excellence' },
                    ]}
                  />
                </div>

                <div style={{ marginTop: 16 }}>
                  <label style={labelStyle}>How can we help?</label>
                  <TextArea
                    rows={4}
                    placeholder="Briefly describe your challenge or goal..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    style={{ ...inputStyle, resize: 'vertical', height: 'auto' }}
                  />
                </div>

                <Button
                  type="primary"
                  htmlType="submit"
                  block
                  size="large"
                  icon={<ArrowRightOutlined />}
                  style={{
                    background: '#C4922A',
                    borderColor: '#C4922A',
                    fontWeight: 600,
                    fontSize: 13,
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                    height: 50,
                    borderRadius: 2,
                    marginTop: 24,
                  }}
                >
                  Request a Consultation
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 992px) {
          .contact-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  );
}

const labelStyle = {
  fontFamily: "'DM Sans', sans-serif",
  color: 'rgba(255,255,255,0.5)',
  fontSize: 11,
  fontWeight: 600,
  letterSpacing: '0.1em',
  textTransform: 'uppercase',
  display: 'block',
  marginBottom: 6,
};
