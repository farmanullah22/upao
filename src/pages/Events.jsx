import { useState } from 'react';
import { Calendar, MapPin, Clock, Tag } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

function AnimBox({ children, delay = 0, style = {} }) {
  const [ref, vis] = useScrollAnimation();
  return <div ref={ref} style={{ opacity: vis ? 1 : 0, transform: vis ? 'none' : 'translateY(28px)', transition: `all 0.7s ease ${delay}s`, ...style }}>{children}</div>;
}

const news = [
  { id: 1, tag: 'Campaign', emoji: '🕊️', color: 'linear-gradient(135deg, #0d4f2e, #1a7a46)', title: 'UPAO Observes National Peace Day with Grand Ceremony in Islamabad', date: 'March 8, 2025', location: 'Jinnah Convention Centre, Islamabad', excerpt: 'Thousands gathered at the grand National Peace Day ceremony, featuring addresses by senior government officials, peace activists, and youth representatives from all four provinces.', tags: ['Peace', 'National Event'] },
  { id: 2, tag: 'Youth', emoji: '👨‍🎓', color: 'linear-gradient(135deg, #c9a84c, #e8c96d)', title: 'Youth Leadership Summit 2025 Draws Record 2,000+ Participants', date: 'February 23, 2025', location: 'PC Hotel, Lahore', excerpt: 'Pakistan\'s largest youth leadership gathering brought together young leaders, entrepreneurs, and changemakers for two days of intensive training, networking, and collaborative action planning.', tags: ['Youth', 'Leadership'] },
  { id: 3, tag: 'Education', emoji: '🎓', color: 'linear-gradient(135deg, #1a7a46, #22a05a)', title: 'UPAO Launches 500-Student Scholarship Program for Deserving Youth', date: 'January 15, 2025', location: 'Ministry of Education, Islamabad', excerpt: 'In partnership with the Higher Education Commission, UPAO announces its most ambitious scholarship program to date, targeting students from underserved communities across rural Pakistan.', tags: ['Education', 'Scholarship'] },
  { id: 4, tag: 'Conference', emoji: '🏛️', color: 'linear-gradient(135deg, #0a3d23, #0d4f2e)', title: 'National Interfaith Harmony Conference Promotes Religious Tolerance', date: 'December 22, 2024', location: 'Islamabad Serena Hotel', excerpt: 'Religious scholars, community leaders, and government representatives came together to sign the "Islamabad Declaration on Interfaith Harmony", a landmark document for national peace.', tags: ['Interfaith', 'Conference'] },
  { id: 5, tag: 'Community', emoji: '🌳', color: 'linear-gradient(135deg, #22a05a, #1a7a46)', title: 'Green Pakistan Drive: 50,000 Trees Planted Across KPK', date: 'November 28, 2024', location: 'Multiple locations, KPK', excerpt: 'UPAO volunteers planted 50,000 trees in partnership with the KPK Forest Department as part of the nationwide 10 Billion Tree Tsunami initiative, engaging local communities in environmental stewardship.', tags: ['Environment', 'Community'] },
  { id: 6, tag: 'Women', emoji: '👩‍💼', color: 'linear-gradient(135deg, #c9a84c, #9a7520)', title: 'Women Empowerment Centers Open in 12 Rural Districts', date: 'October 15, 2024', location: 'Sindh & Balochistan', excerpt: 'Twelve new Women Empowerment Centers opened across Sindh and Balochistan, providing skills training, healthcare access, and entrepreneurship support to over 3,000 women.', tags: ['Women', 'Empowerment'] },
];

const upcomingEvents = [
  { title: 'Pakistan Peace Marathon 2025', date: 'April 14, 2025', time: '7:00 AM', location: 'F-9 Park, Islamabad', type: 'Campaign', spots: 'Open Registration' },
  { title: 'Youth Innovation Challenge', date: 'April 28, 2025', time: '9:00 AM', location: 'NUST, Islamabad', type: 'Youth', spots: '200 Spots Left' },
  { title: 'Community Healthcare Camp – Rawalpindi', date: 'May 5, 2025', time: '8:00 AM', location: 'Rawalpindi District', type: 'Welfare', spots: 'Free Entry' },
  { title: 'National Peace Conference 2025', date: 'May 23, 2025', time: '10:00 AM', location: 'PC Hotel, Islamabad', type: 'Conference', spots: 'Registration Required' },
];

export default function Events() {
  const [tab, setTab] = useState('news');

  return (
    <div className="page-wrapper" style={{ paddingTop: '90px' }}>
      {/* Hero */}
      <section style={{ background: 'linear-gradient(160deg, #041f12, #0d4f2e)', padding: '80px 0 120px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div className="container" style={{ position: 'relative' }}>
          <span className="badge" style={{ background: 'rgba(201,168,76,0.15)', color: 'var(--gold-light)', border: '1px solid rgba(201,168,76,0.3)', marginBottom: '20px' }}>Updates</span>
          <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'clamp(2rem, 4vw, 3.5rem)', color: 'white', marginBottom: '12px' }}>News & Events</h1>
          <p style={{ fontFamily: 'var(--font-urdu)', color: 'rgba(255,255,255,0.5)', marginBottom: '12px', direction: 'rtl' }}>خبریں اور تقریبات</p>
          <p style={{ color: 'rgba(255,255,255,0.7)', maxWidth: '520px', margin: '0 auto' }}>Stay updated with UPAO's latest activities, campaigns, and upcoming events.</p>
        </div>
        <div style={{ position: 'absolute', bottom: -1, left: 0, right: 0 }}>
          <svg viewBox="0 0 1440 60" fill="none"><path d="M0,30 C360,60 720,0 1080,30 C1260,45 1380,20 1440,30 L1440,60 L0,60 Z" fill="white" /></svg>
        </div>
      </section>

      <section className="section-pad" style={{ background: 'white' }}>
        <div className="container">
          {/* Tabs */}
          <div style={{ display: 'flex', gap: '4px', marginBottom: '40px', background: 'var(--gray-100)', padding: '4px', borderRadius: '12px', width: 'fit-content' }}>
            {[['news', '📰 Latest News'], ['events', '📅 Upcoming Events']].map(([key, label]) => (
              <button key={key} onClick={() => setTab(key)} style={{
                padding: '10px 24px', borderRadius: '8px', border: 'none', cursor: 'pointer',
                background: tab === key ? 'white' : 'transparent',
                color: tab === key ? 'var(--green-main)' : 'var(--gray-500)',
                fontWeight: 700, fontSize: '0.9rem', fontFamily: 'inherit',
                boxShadow: tab === key ? 'var(--shadow-sm)' : 'none',
                transition: 'var(--transition)',
              }}>{label}</button>
            ))}
          </div>

          {tab === 'news' && (
            <div style={{ display: 'grid', gap: '24px' }}>
              {news.map(({ id, tag, emoji, color, title, date, location, excerpt, tags }, i) => (
                <AnimBox key={id} delay={i * 0.08}>
                  <div style={{ display: 'grid', gridTemplateColumns: '200px 1fr', gap: '0', borderRadius: 'var(--radius-md)', overflow: 'hidden', border: '1px solid var(--gray-200)', boxShadow: 'var(--shadow-sm)', transition: 'var(--transition)' }}
                    onMouseEnter={e => { e.currentTarget.style.transform = 'translateX(4px)'; e.currentTarget.style.boxShadow = 'var(--shadow-md)'; }}
                    onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = 'var(--shadow-sm)'; }}>
                    <div style={{ background: color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '4rem', minHeight: '160px' }}>{emoji}</div>
                    <div style={{ padding: '24px 28px' }}>
                      <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '10px', flexWrap: 'wrap' }}>
                        <span className="badge" style={{ fontSize: '0.65rem' }}>{tag}</span>
                        <span style={{ color: 'var(--gray-500)', fontSize: '0.78rem', display: 'flex', alignItems: 'center', gap: '4px' }}><Calendar size={12} />{date}</span>
                        <span style={{ color: 'var(--gray-500)', fontSize: '0.78rem', display: 'flex', alignItems: 'center', gap: '4px' }}><MapPin size={12} />{location}</span>
                      </div>
                      <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.1rem', color: 'var(--gray-900)', marginBottom: '10px', lineHeight: 1.4 }}>{title}</h2>
                      <p style={{ color: 'var(--gray-500)', fontSize: '0.87rem', lineHeight: 1.7 }}>{excerpt}</p>
                      <div style={{ display: 'flex', gap: '6px', marginTop: '14px', flexWrap: 'wrap' }}>
                        {tags.map(t => <span key={t} style={{ background: 'var(--green-light)', color: 'var(--green-dark)', fontSize: '0.7rem', fontWeight: 700, padding: '3px 10px', borderRadius: '100px' }}>{t}</span>)}
                      </div>
                    </div>
                  </div>
                </AnimBox>
              ))}
            </div>
          )}

          {tab === 'events' && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
              {upcomingEvents.map(({ title, date, time, location, type, spots }, i) => (
                <AnimBox key={i} delay={i * 0.1}>
                  <div style={{ background: 'var(--green-pale)', borderRadius: 'var(--radius-md)', padding: '28px', border: '1px solid var(--green-light)', transition: 'var(--transition)', height: '100%' }}
                    onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = 'var(--shadow-md)'; }}
                    onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = ''; }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                      <span className="badge" style={{ fontSize: '0.65rem' }}>{type}</span>
                      <span style={{ background: 'var(--gold-pale)', color: 'var(--gold-dark)', fontSize: '0.68rem', fontWeight: 700, padding: '3px 10px', borderRadius: '100px', border: '1px solid rgba(201,168,76,0.3)' }}>{spots}</span>
                    </div>
                    <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1rem', color: 'var(--gray-900)', marginBottom: '16px', lineHeight: 1.4 }}>{title}</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      {[
                        [Calendar, date],
                        [Clock, time],
                        [MapPin, location],
                      ].map(([Icon, text], j) => (
                        <div key={j} style={{ display: 'flex', gap: '8px', alignItems: 'center', color: 'var(--gray-600)', fontSize: '0.83rem' }}>
                          <Icon size={14} style={{ color: 'var(--green-main)', flexShrink: 0 }} />{text}
                        </div>
                      ))}
                    </div>
                    <button style={{ marginTop: '20px', width: '100%', padding: '10px', background: 'linear-gradient(135deg, #1a7a46, #0d4f2e)', color: 'white', border: 'none', borderRadius: '8px', fontWeight: 700, fontSize: '0.85rem', cursor: 'pointer', fontFamily: 'inherit', transition: 'var(--transition)' }}
                      onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-1px)'; }}
                      onMouseLeave={e => { e.currentTarget.style.transform = ''; }}>
                      Register Now
                    </button>
                  </div>
                </AnimBox>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
