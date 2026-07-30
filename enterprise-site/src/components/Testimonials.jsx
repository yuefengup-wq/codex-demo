import React, { useState } from 'react';
import { Button } from 'antd';
import { LeftOutlined, RightOutlined } from '@ant-design/icons';

const TESTIMONIALS = [
  {
    quote:
      "Apex Meridian fundamentally changed how we think about operational complexity. Their team became indistinguishable from our own — and the results proved it. We achieved our 3-year EBITDA target in 18 months.",
    name: 'Margaret Holloway',
    title: 'CEO, Reliant Industrial Group',
    region: 'North America',
    initials: 'MH',
  },
  {
    quote:
      "What separates Apex Meridian from every other firm we've worked with is accountability. They put their principals in the room every week. When we hit resistance, they didn't retreat to PowerPoint — they helped us solve it.",
    name: 'François Delamaire',
    title: 'Group CFO, Société Lumière',
    region: 'Europe',
    initials: 'FD',
  },
  {
    quote:
      "The digital transformation program they designed cut our order-to-delivery cycle by 38% in the first year. The technology was important, but the change management capability they brought was what made it stick.",
    name: 'Priya Ramanathan',
    title: 'Chief Operations Officer, IndoTech Manufacturing',
    region: 'Asia Pacific',
    initials: 'PR',
  },
];

export default function Testimonials() {
  const [activeIdx, setActiveIdx] = useState(0);
  const active = TESTIMONIALS[activeIdx];

  const prev = () => setActiveIdx((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () => setActiveIdx((i) => (i + 1) % TESTIMONIALS.length);

  return (
    <section id="insights" style={{ background: 'var(--color-white)', padding: '100px 0' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 48px' }}>
        <div style={{ textAlign: 'center', marginBottom: 64 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, marginBottom: 20 }}>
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
              Client Voices
            </span>
            <div style={{ width: 32, height: 2, background: 'var(--color-gold)' }} />
          </div>
          <h2
            style={{
              fontFamily: 'var(--font-heading)',
              color: 'var(--color-navy)',
              fontSize: 'clamp(28px, 3.5vw, 42px)',
              fontWeight: 700,
              lineHeight: 1.15,
              margin: 0,
            }}
          >
            Results measured in outcomes, not deliverables
          </h2>
        </div>

        <div style={{ maxWidth: 768, margin: '0 auto' }}>
          <div style={{ background: 'var(--color-cream)', padding: '56px 52px', position: 'relative' }}>
            <svg
              width="40"
              height="40"
              viewBox="0 0 40 40"
              style={{ position: 'absolute', top: 28, left: 32, opacity: 0.25, color: 'var(--color-gold)' }}
            >
              <path
                d="M10 30V20C10 15 13 12 16 10"
                stroke="currentColor"
                strokeWidth="3"
                fill="none"
                strokeLinecap="round"
              />
              <path
                d="M22 30V20C22 15 25 12 28 10"
                stroke="currentColor"
                strokeWidth="3"
                fill="none"
                strokeLinecap="round"
              />
            </svg>

            <p
              style={{
                fontFamily: 'var(--font-heading)',
                color: 'var(--color-gray-900)',
                fontSize: 'clamp(16px, 2vw, 20px)',
                lineHeight: 1.75,
                fontStyle: 'italic',
                marginBottom: 36,
                position: 'relative',
                zIndex: 1,
              }}
            >
              &#x201C;{active.quote}&#x201D;
            </p>

            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <div
                style={{
                  width: 46,
                  height: 46,
                  background: 'var(--color-navy)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <span style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-gold)', fontSize: 14, fontWeight: 700 }}>
                  {active.initials}
                </span>
              </div>
              <div>
                <div style={{ fontFamily: 'var(--font-body)', color: 'var(--color-navy)', fontSize: 15, fontWeight: 600 }}>
                  {active.name}
                </div>
                <div style={{ fontFamily: 'var(--font-body)', color: 'var(--color-gray-400)', fontSize: 13 }}>
                  {active.title} · {active.region}
                </div>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 24 }}>
            <div style={{ display: 'flex', gap: 8 }}>
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveIdx(i)}
                  style={{
                    width: i === activeIdx ? 28 : 8,
                    height: 4,
                    background: i === activeIdx ? 'var(--color-gold)' : 'rgba(11,28,61,0.2)',
                    border: 'none',
                    cursor: 'pointer',
                    padding: 0,
                    transition: 'all 0.3s',
                  }}
                />
              ))}
            </div>

            <div style={{ display: 'flex', gap: 8 }}>
              <Button
                icon={<LeftOutlined />}
                shape="default"
                style={{ borderColor: 'rgba(11,28,61,0.2)', color: 'var(--color-navy)' }}
                onClick={prev}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'var(--color-navy)';
                  e.currentTarget.style.color = '#FFFFFF';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'transparent';
                  e.currentTarget.style.color = 'var(--color-navy)';
                }}
              />
              <Button
                icon={<RightOutlined />}
                shape="default"
                style={{ borderColor: 'rgba(11,28,61,0.2)', color: 'var(--color-navy)' }}
                onClick={next}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'var(--color-navy)';
                  e.currentTarget.style.color = '#FFFFFF';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'transparent';
                  e.currentTarget.style.color = 'var(--color-navy)';
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
