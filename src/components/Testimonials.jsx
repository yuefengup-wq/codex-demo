import { useState } from 'react';
import { Button, Typography } from 'antd';
import { LeftOutlined, RightOutlined } from '@ant-design/icons';
import { Quote } from 'lucide-react';

const { Title, Text } = Typography;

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
      'The digital transformation program they designed cut our order-to-delivery cycle by 38% in the first year. The technology was important, but the change management capability they brought was what made it stick.',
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
    <section id="insights" style={{ background: '#FFFFFF', padding: '100px 0' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 48px' }}>
        {/* Section header */}
        <div style={{ marginBottom: 64, textAlign: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, marginBottom: 20 }}>
            <div style={{ width: 32, height: 2, background: '#C4922A' }} />
            <Text style={{
              fontFamily: "'DM Sans', sans-serif",
              color: '#C4922A',
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
            }}>
              Client Voices
            </Text>
            <div style={{ width: 32, height: 2, background: '#C4922A' }} />
          </div>
          <h2 style={{
            fontFamily: "'Libre Baskerville', serif",
            color: '#0B1C3D',
            fontSize: 'clamp(28px, 3.5vw, 42px)',
            fontWeight: 700,
            lineHeight: 1.15,
            margin: 0,
          }}>
            Results measured in outcomes, not deliverables
          </h2>
        </div>

        {/* Testimonial card */}
        <div style={{ maxWidth: 768, margin: '0 auto' }}>
          <div style={{ background: '#F7F6F2', padding: '56px 52px', position: 'relative' }}>
            <Quote
              size={40}
              style={{
                color: 'rgba(196,146,42,0.25)',
                position: 'absolute',
                top: 28,
                left: 32,
              }}
            />

            <p style={{
              fontFamily: "'Libre Baskerville', serif",
              color: '#111827',
              fontSize: 'clamp(16px, 2vw, 20px)',
              lineHeight: 1.75,
              fontStyle: 'italic',
              marginBottom: 36,
              position: 'relative',
              zIndex: 1,
            }}>
              "{active.quote}"
            </p>

            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <div style={{
                width: 46,
                height: 46,
                background: '#0B1C3D',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}>
                <span style={{
                  fontFamily: "'Libre Baskerville', serif",
                  color: '#C4922A',
                  fontSize: 14,
                  fontWeight: 700,
                }}>
                  {active.initials}
                </span>
              </div>
              <div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", color: '#0B1C3D', fontSize: 15, fontWeight: 600 }}>
                  {active.name}
                </div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", color: '#6B7280', fontSize: 13 }}>
                  {active.title} · {active.region}
                </div>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 24 }}>
            <div style={{ display: 'flex', gap: 8 }}>
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveIdx(i)}
                  style={{
                    width: i === activeIdx ? 28 : 8,
                    height: 4,
                    background: i === activeIdx ? '#C4922A' : 'rgba(11,28,61,0.2)',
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
                shape="default"
                icon={<LeftOutlined />}
                onClick={prev}
                style={{
                  width: 40,
                  height: 40,
                  borderColor: 'rgba(11,28,61,0.2)',
                  color: '#0B1C3D',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderRadius: 2,
                }}
              />
              <Button
                shape="default"
                icon={<RightOutlined />}
                onClick={next}
                style={{
                  width: 40,
                  height: 40,
                  borderColor: 'rgba(11,28,61,0.2)',
                  color: '#0B1C3D',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderRadius: 2,
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
