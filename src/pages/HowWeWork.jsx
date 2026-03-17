import { Link } from 'react-router-dom';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

function AnimBox({ children, delay = 0, style = {} }) {
  const [ref, vis] = useScrollAnimation();
  return <div ref={ref} style={{ opacity: vis ? 1 : 0, transform: vis ? 'none' : 'translateY(28px)', transition: `all 0.7s ease ${delay}s`, ...style }}>{children}</div>;
}

const steps = [
  { num: '01', icon: '🔍', title: 'Research & Assessment', desc: 'We begin with comprehensive community assessments, data collection, and stakeholder consultations to understand local needs and peace challenges.', color: 'var(--green-main)' },
  { num: '02', icon: '📋', title: 'Strategy & Planning', desc: 'Our expert team designs evidence-based intervention strategies, sets measurable goals, and allocates resources in consultation with government partners.', color: 'var(--gold-dark)' },
  { num: '03', icon: '🚀', title: 'Program Implementation', desc: 'Trained volunteers and professional staff execute programs at the community level, ensuring cultural sensitivity and local ownership.', color: 'var(--green-main)' },
  { num: '04', icon: '📊', title: 'Monitoring & Evaluation', desc: 'Continuous monitoring against KPIs, regular field visits, and impact assessments ensure programs remain on track and deliver results.', color: 'var(--gold-dark)' },
  { num: '05', icon: '🔄', title: 'Learning & Adaptation', desc: 'Feedback loops and learning sessions help us adapt programs based on real outcomes, ensuring continuous improvement and greater impact.', color: 'var(--green-main)' },
  { num: '06', icon: '📣', title: 'Advocacy & Scale', desc: 'Successful models are documented, shared with policymakers, and scaled to new communities and provinces for broader national impact.', color: 'var(--gold-dark)' },
];

const pillars = [
  { icon: '🏛️', title: 'Government Alignment', desc: 'All programs align with national peace and development policies, ensuring synergy with government priorities and resource optimization.' },
  { icon: '🤝', title: 'Community Partnership', desc: 'We work hand-in-hand with local communities, respecting their wisdom, leadership, and ownership of development processes.' },
  { icon: '🌐', title: 'International Standards', desc: 'Our methods adhere to international best practices in peacebuilding, development, and humanitarian work.' },
  { icon: '💡', title: 'Innovation Driven', desc: 'We leverage technology, data, and creative approaches to design more effective and sustainable peace programs.' },
];

export default function HowWeWork() {
  return (
    <div className="page-wrapper" style={{ paddingTop: '90px' }}>
      {/* Hero */}
      <section style={{ background: 'linear-gradient(160deg, #041f12, #0d4f2e)', padding: '80px 0 120px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div className="container" style={{ position: 'relative' }}>
          <span className="badge" style={{ background: 'rgba(201,168,76,0.15)', color: 'var(--gold-light)', border: '1px solid rgba(201,168,76,0.3)', marginBottom: '20px' }}>Our Approach</span>
          <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'clamp(2rem, 4vw, 3.5rem)', color: 'white', marginBottom: '16px' }}>How We Work</h1>
          <p style={{ fontFamily: 'var(--font-urdu)', color: 'rgba(255,255,255,0.5)', marginBottom: '16px', direction: 'rtl' }}>ہمارا طریقہ کار</p>
          <p style={{ color: 'rgba(255,255,255,0.7)', maxWidth: '580px', margin: '0 auto', lineHeight: 1.8 }}>
            A systematic, community-centered approach that combines rigorous planning with grassroots execution for maximum and sustainable impact.
          </p>
        </div>
        <div style={{ position: 'absolute', bottom: -1, left: 0, right: 0 }}>
          <svg viewBox="0 0 1440 60" fill="none"><path d="M0,30 C360,60 720,0 1080,30 C1260,45 1380,20 1440,30 L1440,60 L0,60 Z" fill="white" /></svg>
        </div>
      </section>

      {/* Steps */}
      <section className="section-pad" style={{ background: 'white' }}>
        <div className="container">
          <AnimBox style={{ textAlign: 'center', maxWidth: '580px', margin: '0 auto 56px' }}>
            <span className="badge" style={{ marginBottom: '16px' }}>6-Step Process</span>
            <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '2.2rem', color: 'var(--gray-900)', marginBottom: '12px' }}>Our Implementation Cycle</h2>
            <p style={{ color: 'var(--gray-500)' }}>From community assessment to policy advocacy — a proven cycle for sustainable peace and development.</p>
          </AnimBox>

          <div style={{ position: 'relative' }}>
            {/* Connector line */}
            <div style={{ position: 'absolute', left: '50%', top: 0, bottom: 0, width: '2px', background: 'linear-gradient(to bottom, var(--green-light), var(--gold-pale), var(--green-light))', transform: 'translateX(-50%)', zIndex: 0 }} className="step-line" />

            {steps.map(({ num, icon, title, desc, color }, i) => (
              <AnimBox key={i} delay={i * 0.1}>
                <div style={{
                  display: 'flex', gap: '32px', alignItems: 'flex-start',
                  marginBottom: '40px', position: 'relative', zIndex: 1,
                  flexDirection: i % 2 === 0 ? 'row' : 'row-reverse',
                }}>
                  {/* Content */}
                  <div style={{ flex: 1, display: 'flex', justifyContent: i % 2 === 0 ? 'flex-end' : 'flex-start' }}>
                    <div style={{ background: color === 'var(--green-main)' ? 'var(--green-light)' : 'var(--gold-pale)', borderRadius: 'var(--radius-lg)', padding: '28px', maxWidth: '420px', border: `1px solid ${color}22`, transition: 'var(--transition)' }}
                      onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = 'var(--shadow-md)'; }}
                      onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = ''; }}>
                      <div style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '2rem', color: color, opacity: 0.3, lineHeight: 1, marginBottom: '8px' }}>{num}</div>
                      <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.2rem', color: 'var(--gray-900)', marginBottom: '10px' }}>{title}</h3>
                      <p style={{ color: 'var(--gray-500)', fontSize: '0.9rem', lineHeight: 1.75 }}>{desc}</p>
                    </div>
                  </div>
                  {/* Center dot */}
                  <div style={{ width: 56, height: 56, borderRadius: '50%', background: color === 'var(--green-main)' ? 'var(--green-light)' : 'var(--gold-pale)', border: `3px solid ${color}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', flexShrink: 0, boxShadow: `0 0 0 6px white` }}>{icon}</div>
                  {/* Empty space */}
                  <div style={{ flex: 1 }} />
                </div>
              </AnimBox>
            ))}
          </div>
        </div>
        <style>{`@media(max-width:700px){.step-line{display:none;}}`}</style>
      </section>

      {/* Pillars */}
      <section className="section-pad" style={{ background: 'var(--green-pale)' }}>
        <div className="container">
          <AnimBox style={{ textAlign: 'center', maxWidth: '560px', margin: '0 auto 48px' }}>
            <span className="badge" style={{ marginBottom: '16px' }}>Our Foundation</span>
            <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '2.2rem', color: 'var(--gray-900)' }}>Four Pillars of Our Work</h2>
          </AnimBox>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px' }}>
            {pillars.map(({ icon, title, desc }, i) => (
              <AnimBox key={i} delay={i * 0.12}>
                <div style={{ background: 'white', borderRadius: 'var(--radius-lg)', padding: '32px', textAlign: 'center', border: '1px solid var(--gray-200)', height: '100%', transition: 'var(--transition)' }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = 'var(--shadow-md)'; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = ''; }}>
                  <div style={{ fontSize: '3rem', marginBottom: '16px' }}>{icon}</div>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.1rem', color: 'var(--gray-900)', marginBottom: '10px' }}>{title}</h3>
                  <p style={{ color: 'var(--gray-500)', fontSize: '0.88rem', lineHeight: 1.75 }}>{desc}</p>
                </div>
              </AnimBox>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
