import React, { useState } from 'react';
import { Button, Input, Form, Select, Row, Col, Typography } from 'antd';
import { ArrowRightOutlined, EnvironmentOutlined, PhoneOutlined, MailOutlined } from '@ant-design/icons';

const { TextArea } = Input;
const { Title, Text } = Typography;

const CONTACT_INFO = [
  { icon: <EnvironmentOutlined />, label: 'Headquarters', value: 'One Financial Center, Boston, MA 02111' },
  { icon: <PhoneOutlined />, label: 'Direct line', value: '+1 (617) 420-8800' },
  { icon: <MailOutlined />, label: 'Enquiries', value: 'principals@apexmeridian.com' },
];

const SERVICE_OPTIONS = [
  { value: 'strategy', label: 'Strategic Advisory' },
  { value: 'digital', label: 'Digital Transformation' },
  { value: 'operations', label: 'Global Operations' },
  { value: 'risk', label: 'Risk & Compliance' },
  { value: 'talent', label: 'Talent & Organization' },
  { value: 'performance', label: 'Performance Excellence' },
];

export default function ContactCTA() {
  const [submitted, setSubmitted] = useState(false);

  const onFinish = () => setSubmitted(true);

  const darkInputStyle = {
    fontFamily: 'var(--font-body)',
    background: 'rgba(255,255,255,0.07)',
    borderColor: 'rgba(255,255,255,0.15)',
    color: '#FFFFFF',
    borderRadius: 0,
    padding: '13px 16px',
  };

  return (
    <section id="contact" style={{ background: 'var(--color-navy)', padding: '100px 0' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 48px' }}>
        <Row gutter={[64, 64]}>
          <Col xs={24} lg={12}>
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
                Start a Conversation
              </span>
            </div>

            <h2
              style={{
                fontFamily: 'var(--font-heading)',
                color: '#FFFFFF',
                fontSize: 'clamp(28px, 3.5vw, 44px)',
                fontWeight: 700,
                lineHeight: 1.15,
                marginBottom: 20,
              }}
            >
              Your next transformation starts with a conversation
            </h2>

            <p
              style={{
                fontFamily: 'var(--font-body)',
                color: 'rgba(255,255,255,0.6)',
                fontSize: 15,
                lineHeight: 1.75,
                marginBottom: 48,
              }}
            >
              Speak directly with one of our senior principals — no junior consultants, no sales team.
              We'll discuss your situation candidly and tell you honestly whether and how we can help.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              {CONTACT_INFO.map(({ icon, label, value }) => (
                <div key={label} style={{ display: 'flex', alignItems: 'flex-start', gap: 16 }}>
                  <div
                    style={{
                      width: 38,
                      height: 38,
                      border: '1px solid rgba(196,146,42,0.3)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      color: 'var(--color-gold)',
                      fontSize: 15,
                    }}
                  >
                    {icon}
                  </div>
                  <div>
                    <div
                      style={{
                        fontFamily: 'var(--font-body)',
                        color: 'rgba(255,255,255,0.4)',
                        fontSize: 11,
                        fontWeight: 600,
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        marginBottom: 2,
                      }}
                    >
                      {label}
                    </div>
                    <div style={{ fontFamily: 'var(--font-body)', color: 'rgba(255,255,255,0.82)', fontSize: 14 }}>
                      {value}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Col>

          <Col xs={24} lg={12}>
            <div style={{ background: 'rgba(255,255,255,0.04)', padding: '44px 40px' }}>
              {submitted ? (
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    textAlign: 'center',
                    gap: 20,
                    minHeight: 360,
                  }}
                >
                  <div
                    style={{
                      width: 56,
                      height: 56,
                      background: 'var(--color-gold)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <ArrowRightOutlined style={{ color: '#FFFFFF', fontSize: 24 }} />
                  </div>
                  <h3 style={{ fontFamily: 'var(--font-heading)', color: '#FFFFFF', fontSize: 22, fontWeight: 700, margin: 0 }}>
                    Message received
                  </h3>
                  <p style={{ fontFamily: 'var(--font-body)', color: 'rgba(255,255,255,0.6)', fontSize: 14, lineHeight: 1.7, margin: 0 }}>
                    A senior principal will contact you within one business day. We look forward to the conversation.
                  </p>
                </div>
              ) : (
                <Form layout="vertical" onFinish={onFinish}>
                  <Row gutter={16}>
                    <Col xs={24} sm={12}>
                      <Form.Item
                        label={<span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase' }}>Full Name</span>}
                        name="name"
                        rules={[{ required: true }]}
                      >
                        <Input placeholder="Jane Smith" style={darkInputStyle} />
                      </Form.Item>
                    </Col>
                    <Col xs={24} sm={12}>
                      <Form.Item
                        label={<span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase' }}>Company</span>}
                        name="company"
                        rules={[{ required: true }]}
                      >
                        <Input placeholder="Acme Corporation" style={darkInputStyle} />
                      </Form.Item>
                    </Col>
                  </Row>

                  <Form.Item
                    label={<span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase' }}>Business Email</span>}
                    name="email"
                    rules={[{ required: true, type: 'email' }]}
                  >
                    <Input placeholder="jane@company.com" style={darkInputStyle} />
                  </Form.Item>

                  <Form.Item
                    label={<span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase' }}>Area of Interest</span>}
                    name="interest"
                  >
                    <Select
                      placeholder="Select a service area"
                      options={SERVICE_OPTIONS}
                      style={{
                        ...darkInputStyle,
                        width: '100%',
                        height: 'auto',
                      }}
                      dropdownStyle={{ background: 'var(--color-navy)' }}
                    />
                  </Form.Item>

                  <Form.Item
                    label={<span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase' }}>How can we help?</span>}
                    name="message"
                  >
                    <TextArea rows={4} placeholder="Briefly describe your challenge or goal..." style={darkInputStyle} />
                  </Form.Item>

                  <Form.Item style={{ marginBottom: 0 }}>
                    <Button
                      type="primary"
                      htmlType="submit"
                      icon={<ArrowRightOutlined />}
                      block
                      style={{
                        fontFamily: 'var(--font-body)',
                        background: 'var(--color-gold)',
                        color: '#FFFFFF',
                        border: 'none',
                        fontWeight: 600,
                        fontSize: 13,
                        letterSpacing: '0.06em',
                        textTransform: 'uppercase',
                        padding: '15px 32px',
                        height: 'auto',
                        borderRadius: 0,
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--color-gold-dark)')}
                      onMouseLeave={(e) => (e.currentTarget.style.background = 'var(--color-gold)')}
                    >
                      Request a Consultation
                    </Button>
                  </Form.Item>
                </Form>
              )}
            </div>
          </Col>
        </Row>
      </div>
    </section>
  );
}
