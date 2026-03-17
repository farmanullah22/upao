import React from 'react'
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

function AnimBox({ children, delay = 0, style = {} }) {
  const [ref, vis] = useScrollAnimation();
  return (
    <div ref={ref} style={{ opacity: vis ? 1 : 0, transform: vis ? 'none' : 'translateY(28px)', transition: `all 0.7s ease ${delay}s`, ...style }}>
      {children}
    </div>
  );
}

const leadership = [
  { name: 'Mr. Ahmad Nawaz Khan', role: 'Chairman', emoji: '👨‍💼', bg: 'var(--green-light)' },
  { name: 'Dr. Fatima Malik', role: 'Executive Director', emoji: '👩‍💼', bg: 'var(--gold-pale)' },
  { name: 'Prof. Zafar Iqbal', role: 'Director Programs', emoji: '👨‍🏫', bg: 'var(--green-light)' },
  { name: 'Ms. Sana Hussain', role: 'Head of Youth Wing', emoji: '👩‍🎓', bg: 'var(--gold-pale)' },
];

function LeaderShip() {
  return (
        
      <section className="section-pad" style={{ background: 'white' }}>
        <div className="container">
          <AnimBox style={{ textAlign: 'center', maxWidth: '560px', margin: '0 auto 48px' }}>
            <span className="badge" style={{ marginBottom: '16px' }}>Leadership</span>
            <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '2.2rem', color: 'var(--gray-900)' }}>Our Leadership Team</h2>
          </AnimBox>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '24px' }}>
            {leadership.map(({ name, role, emoji, bg }, i) => (
              <AnimBox key={i} delay={i * 0.1}>
                <div style={{ background: bg, borderRadius: 'var(--radius-lg)', padding: '32px 24px', textAlign: 'center', border: '1px solid var(--gray-200)', transition: 'var(--transition)' }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = 'var(--shadow-md)'; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = ''; }}>
                  <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.5rem', margin: '0 auto 16px', boxShadow: 'var(--shadow-sm)' }}>{emoji}</div>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1rem', color: 'var(--gray-900)', marginBottom: '6px' }}>{name}</h3>
                  <p style={{ color: 'var(--green-main)', fontSize: '0.83rem', fontWeight: 700 }}>{role}</p>
                </div>
              </AnimBox>
            ))}
          </div>
        </div>
      </section>
  )
}

export default LeaderShip