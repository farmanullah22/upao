import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Heart, Users, Award, Globe, Clock, MapPin } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

function AnimBox({ children, delay = 0, style = {} }) {
  const [ref, vis] = useScrollAnimation();
  return (
    <div ref={ref} style={{ opacity: vis ? 1 : 0, transform: vis ? 'none' : 'translateY(28px)', transition: `all 0.7s ease ${delay}s`, ...style }}>
      {children}
    </div>
  );
}

const volunteerRoles = [
  { icon: '🕊️', title: 'Peace Ambassador', desc: 'Lead community peace campaigns, facilitate dialogue workshops, and represent UPAO at local events.', commitment: '8-10 hrs/week', skills: ['Communication', 'Leadership', 'Community engagement'] },
  { icon: '👨‍🏫', title: 'Education Volunteer', desc: 'Teach literacy classes, tutor underprivileged students, and support our community learning centers.', commitment: '6-8 hrs/week', skills: ['Teaching', 'Patience', 'Subject expertise'] },
  { icon: '📱', title: 'Digital Advocate', desc: 'Manage social media campaigns, create awareness content, and amplify UPAO\'s peace message online.', commitment: '5-7 hrs/week', skills: ['Social media', 'Content creation', 'Graphic design'] },
  { icon: '🩺', title: 'Healthcare Volunteer', desc: 'Assist at medical camps, conduct health awareness sessions, and support community healthcare outreach.', commitment: '4-6 hrs/week', skills: ['Medical background', 'First aid', 'Empathy'] },
  { icon: '🌍', title: 'Community Organizer', desc: 'Mobilize local communities, coordinate events, and build grassroots networks for sustainable change.', commitment: '10-12 hrs/week', skills: ['Organization', 'Networking', 'Motivation'] },
  { icon: '🎨', title: 'Creative Volunteer', desc: 'Design materials, document events through photography/videography, and create awareness campaigns.', commitment: '4-6 hrs/week', skills: ['Design', 'Photography', 'Creativity'] },
];

const benefits = [
  { icon: Award, title: 'Official Certificate', desc: 'Receive a Government of Pakistan–recognized volunteer certificate' },
  { icon: Users, title: 'National Network', desc: 'Connect with 1,200+ volunteers and change-makers across Pakistan' },
  { icon: Heart, title: 'Personal Growth', desc: 'Develop leadership, communication, and civic skills' },
  { icon: Globe, title: 'Real Impact', desc: 'Directly contribute to peace and community development' },
];

const faqs = [
  { q: 'Who can volunteer with UPAO?', a: 'Any Pakistani citizen aged 18 and above with a genuine commitment to peace and community development. Students, professionals, and retirees are all welcome.' },
  { q: 'Is there any fee to volunteer?', a: 'No. Volunteering with UPAO is completely free. We may cover transportation costs for official assignments.' },
  { q: 'Can I volunteer remotely?', a: 'Yes. Many roles such as Digital Advocate and content creation can be performed remotely from anywhere in Pakistan.' },
  { q: 'How long is the volunteer commitment?', a: 'We ask for a minimum 3-month commitment. Specific weekly hours vary by role, ranging from 4 to 12 hours per week.' },
  { q: 'Will I receive training?', a: 'Absolutely. All volunteers receive an orientation session plus role-specific training before beginning their assignments.' },
];

export default function Volunteer() {
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div className="page-wrapper" style={{ paddingTop: '90px' }}>
      {/* HERO */}
      <section style={{
        background: 'linear-gradient(160deg, #041f12 0%, #0d4f2e 50%, #1a7a46 100%)',
        padding: '80px 0 130px', position: 'relative', overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', inset: 0 }}>
          <div style={{ position: 'absolute', top: '15%', right: '10%', width: 280, height: 280, borderRadius: '50%', background: 'radial-gradient(circle, rgba(201,168,76,0.12) 0%, transparent 70%)' }} />
          {[200, 330, 460].map((sz, i) => (
            <div key={i} style={{ position: 'absolute', right: '-8%', top: '50%', transform: 'translateY(-50%)', width: sz, height: sz, borderRadius: '50%', border: `1px solid rgba(255,255,255,${0.04 - i * 0.01})` }} />
          ))}
        </div>
        <div className="container" style={{ position: 'relative', display: 'grid', gridTemplateColumns: '1fr auto', gap: '40px', alignItems: 'center' }}>
          <div style={{ maxWidth: '680px' }}>
            <span className="badge" style={{ background: 'rgba(201,168,76,0.15)', color: 'var(--gold-light)', border: '1px solid rgba(201,168,76,0.3)', marginBottom: '24px' }}>
              🤝 Join 1,200+ Volunteers
            </span>
            <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'clamp(2rem, 5vw, 3.8rem)', color: 'white', lineHeight: 1.1, marginBottom: '16px' }}>
              Volunteer for a<br /><span style={{ color: 'var(--gold-light)' }}>Peaceful Pakistan</span>
            </h1>
            <p style={{ fontFamily: 'var(--font-urdu)', direction: 'rtl', textAlign: 'right', color: 'rgba(255,255,255,0.5)', fontSize: '1rem', lineHeight: 2.3, marginBottom: '16px' }}>
              ہمارے ساتھ رضاکارانہ خدمت میں شامل ہوں
            </p>
            <p style={{ color: 'rgba(255,255,255,0.72)', fontSize: '1.08rem', lineHeight: 1.8, marginBottom: '36px', maxWidth: '540px' }}>
              Be part of Pakistan's largest government-backed peace volunteer network. Your time, skills, and passion can transform communities and build a brighter future.
            </p>
            <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
              <Link to="/register" style={{
                display: 'inline-flex', alignItems: 'center', gap: '10px',
                background: 'linear-gradient(135deg, #c9a84c, #e8c96d)',
                color: '#0d4f2e', padding: '14px 30px', borderRadius: '12px',
                fontWeight: 800, fontSize: '0.95rem',
                boxShadow: '0 4px 24px rgba(201,168,76,0.4)', transition: 'var(--transition)',
              }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 32px rgba(201,168,76,0.5)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '0 4px 24px rgba(201,168,76,0.4)'; }}>
                Apply Now <ArrowRight size={16} />
              </Link>
              <a href="#roles" style={{
                display: 'inline-flex', alignItems: 'center', gap: '10px',
                background: 'rgba(255,255,255,0.1)', color: 'white',
                padding: '14px 30px', borderRadius: '12px', fontWeight: 700,
                border: '1px solid rgba(255,255,255,0.2)', transition: 'var(--transition)',
              }}
                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.18)'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; }}>
                Explore Roles
              </a>
            </div>
          </div>
          {/* Stats pill */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }} className="hero-stats">
            {[
              { n: '1,200+', label: 'Active Volunteers', icon: '👥' },
              { n: '28', label: 'Districts Covered', icon: '🗺️' },
              { n: '50K+', label: 'Lives Impacted', icon: '❤️' },
            ].map(({ n, label, icon }, i) => (
              <div key={i} style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: '14px', padding: '16px 24px', backdropFilter: 'blur(10px)', textAlign: 'center', minWidth: 140 }}>
                <div style={{ fontSize: '1.6rem', marginBottom: '4px' }}>{icon}</div>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '1.5rem', color: 'var(--gold-light)', lineHeight: 1 }}>{n}</div>
                <div style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.72rem', fontWeight: 600, marginTop: '4px' }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
        <div style={{ position: 'absolute', bottom: -1, left: 0, right: 0 }}>
          <svg viewBox="0 0 1440 70" fill="none">
            <path d="M0,35 C240,70 480,0 720,35 C960,70 1200,0 1440,35 L1440,70 L0,70 Z" fill="white" />
          </svg>
        </div>
        <style>{`@media(max-width:768px){.hero-stats{display:none!important;}}`}</style>
      </section>

      {/* BENEFITS */}
      <section className="section-pad" style={{ background: 'white' }}>
        <div className="container">
          <AnimBox style={{ textAlign: 'center', maxWidth: '580px', margin: '0 auto 52px' }}>
            <span className="badge" style={{ marginBottom: '14px' }}>Why Volunteer With Us</span>
            <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', color: 'var(--gray-900)', marginBottom: '12px' }}>
              What You Gain
            </h2>
            <p style={{ color: 'var(--gray-500)', lineHeight: 1.8 }}>More than just volunteering — join a movement that grows you as a leader and citizen.</p>
          </AnimBox>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px' }}>
            {benefits.map(({ icon: Icon, title, desc }, i) => (
              <AnimBox key={i} delay={i * 0.1}>
                <div style={{
                  background: i % 2 === 0 ? 'var(--green-pale)' : 'var(--gold-pale)',
                  borderRadius: 'var(--radius-lg)', padding: '32px 24px', textAlign: 'center',
                  border: `1px solid ${i % 2 === 0 ? 'rgba(26,122,70,0.12)' : 'rgba(201,168,76,0.2)'}`,
                  transition: 'var(--transition)',
                }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = 'var(--shadow-md)'; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = ''; }}>
                  <div style={{ width: 60, height: 60, borderRadius: '18px', background: i % 2 === 0 ? 'var(--green-light)' : 'rgba(201,168,76,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 18px' }}>
                    <Icon size={26} style={{ color: i % 2 === 0 ? 'var(--green-main)' : 'var(--gold-dark)' }} />
                  </div>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.05rem', color: 'var(--gray-900)', marginBottom: '10px' }}>{title}</h3>
                  <p style={{ color: 'var(--gray-500)', fontSize: '0.87rem', lineHeight: 1.7 }}>{desc}</p>
                </div>
              </AnimBox>
            ))}
          </div>
        </div>
      </section>

      {/* VOLUNTEER ROLES */}
      <section id="roles" className="section-pad" style={{ background: 'var(--gray-100)' }}>
        <div className="container">
          <AnimBox style={{ textAlign: 'center', maxWidth: '580px', margin: '0 auto 52px' }}>
            <span className="badge" style={{ marginBottom: '14px' }}>Open Positions</span>
            <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', color: 'var(--gray-900)', marginBottom: '12px' }}>
              Volunteer Roles
            </h2>
            <p style={{ color: 'var(--gray-500)', lineHeight: 1.8 }}>Choose a role that matches your skills, passion, and availability. All roles contribute equally to our mission.</p>
          </AnimBox>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
            {volunteerRoles.map(({ icon, title, desc, commitment, skills }, i) => (
              <AnimBox key={i} delay={i * 0.08}>
                <div style={{
                  background: 'white', borderRadius: 'var(--radius-lg)', padding: '28px',
                  border: '1px solid var(--gray-200)', boxShadow: 'var(--shadow-sm)',
                  height: '100%', display: 'flex', flexDirection: 'column', transition: 'var(--transition)',
                }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-5px)'; e.currentTarget.style.boxShadow = 'var(--shadow-lg)'; e.currentTarget.style.borderColor = 'var(--green-light)'; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = 'var(--shadow-sm)'; e.currentTarget.style.borderColor = 'var(--gray-200)'; }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                    <div style={{ fontSize: '2.6rem' }}>{icon}</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '5px', background: 'var(--green-light)', color: 'var(--green-dark)', fontSize: '0.7rem', fontWeight: 700, padding: '4px 10px', borderRadius: '100px' }}>
                      <Clock size={11} /> {commitment}
                    </div>
                  </div>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.1rem', color: 'var(--gray-900)', marginBottom: '10px' }}>{title}</h3>
                  <p style={{ color: 'var(--gray-500)', fontSize: '0.88rem', lineHeight: 1.75, flex: 1, marginBottom: '18px' }}>{desc}</p>
                  <div style={{ borderTop: '1px solid var(--gray-100)', paddingTop: '14px' }}>
                    <p style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--gray-500)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '8px' }}>Key Skills</p>
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                      {skills.map(s => (
                        <span key={s} style={{ background: 'var(--gray-100)', color: 'var(--gray-700)', fontSize: '0.72rem', fontWeight: 600, padding: '3px 10px', borderRadius: '100px' }}>{s}</span>
                      ))}
                    </div>
                  </div>
                  <Link to="/register" style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px',
                    marginTop: '16px', padding: '10px', background: 'var(--green-light)',
                    color: 'var(--green-dark)', borderRadius: '10px', fontWeight: 700, fontSize: '0.85rem',
                    transition: 'var(--transition)',
                  }}
                    onMouseEnter={e => { e.currentTarget.style.background = 'var(--green-main)'; e.currentTarget.style.color = 'white'; }}
                    onMouseLeave={e => { e.currentTarget.style.background = 'var(--green-light)'; e.currentTarget.style.color = 'var(--green-dark)'; }}>
                    Apply for this Role <ArrowRight size={13} />
                  </Link>
                </div>
              </AnimBox>
            ))}
          </div>
        </div>
      </section>

      {/* HOW TO JOIN */}
      <section className="section-pad" style={{ background: 'white' }}>
        <div className="container">
          <AnimBox style={{ textAlign: 'center', maxWidth: '560px', margin: '0 auto 52px' }}>
            <span className="badge" style={{ marginBottom: '14px' }}>Simple Process</span>
            <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', color: 'var(--gray-900)', marginBottom: '12px' }}>
              How to Join
            </h2>
          </AnimBox>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', position: 'relative' }}>
            {[
              { step: '01', icon: '📝', title: 'Register Online', desc: 'Fill out the volunteer application form with your personal details and preferred role.' },
              { step: '02', icon: '✅', title: 'Get Verified', desc: 'Our team reviews your application and verifies your CNIC within 3-5 working days.' },
              { step: '03', icon: '🎓', title: 'Attend Orientation', desc: 'Join a mandatory online or in-person orientation session to understand UPAO\'s mission and code of conduct.' },
              { step: '04', icon: '🚀', title: 'Start Volunteering', desc: 'Get assigned to a team, receive your volunteer card, and begin making a difference!' },
            ].map(({ step, icon, title, desc }, i) => (
              <AnimBox key={i} delay={i * 0.12}>
                <div style={{ textAlign: 'center', padding: '32px 20px', background: 'var(--green-pale)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--green-light)', position: 'relative' }}>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '3rem', color: 'var(--green-main)', opacity: 0.15, lineHeight: 1, position: 'absolute', top: '12px', right: '16px' }}>{step}</div>
                  <div style={{ fontSize: '2.5rem', marginBottom: '16px' }}>{icon}</div>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.05rem', color: 'var(--gray-900)', marginBottom: '10px' }}>{title}</h3>
                  <p style={{ color: 'var(--gray-500)', fontSize: '0.85rem', lineHeight: 1.7 }}>{desc}</p>
                </div>
              </AnimBox>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-pad" style={{ background: 'var(--green-pale)' }}>
        <div className="container" style={{ maxWidth: '760px' }}>
          <AnimBox style={{ textAlign: 'center', marginBottom: '48px' }}>
            <span className="badge" style={{ marginBottom: '14px' }}>Questions?</span>
            <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', color: 'var(--gray-900)' }}>
              Frequently Asked Questions
            </h2>
          </AnimBox>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {faqs.map(({ q, a }, i) => (
              <AnimBox key={i} delay={i * 0.07}>
                <div style={{ background: 'white', borderRadius: 'var(--radius-md)', border: '1px solid var(--gray-200)', overflow: 'hidden', boxShadow: 'var(--shadow-sm)', transition: 'var(--transition)' }}
                  onMouseEnter={e => { e.currentTarget.style.boxShadow = 'var(--shadow-md)'; }}
                  onMouseLeave={e => { e.currentTarget.style.boxShadow = 'var(--shadow-sm)'; }}>
                  <button onClick={() => setOpenFaq(openFaq === i ? null : i)} style={{ width: '100%', textAlign: 'left', padding: '20px 24px', background: 'none', border: 'none', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', fontFamily: 'inherit' }}>
                    <span style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--gray-900)', lineHeight: 1.4 }}>{q}</span>
                    <span style={{ color: 'var(--green-main)', fontSize: '1.4rem', flexShrink: 0, transform: openFaq === i ? 'rotate(45deg)' : 'none', transition: 'transform 0.3s' }}>+</span>
                  </button>
                  {openFaq === i && (
                    <div style={{ padding: '0 24px 20px', borderTop: '1px solid var(--gray-100)', animation: 'fadeInUp 0.3s ease' }}>
                      <p style={{ color: 'var(--gray-500)', fontSize: '0.9rem', lineHeight: 1.8, paddingTop: '16px' }}>{a}</p>
                    </div>
                  )}
                </div>
              </AnimBox>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section style={{ background: 'linear-gradient(135deg, #0d4f2e 0%, #1a7a46 60%, #22a05a 100%)', padding: '80px 0', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0 }}>
          {[250, 420, 600].map((sz, i) => (
            <div key={i} style={{ position: 'absolute', borderRadius: '50%', border: '1px solid rgba(255,255,255,0.05)', width: sz, height: sz, top: '50%', left: '50%', transform: 'translate(-50%,-50%)' }} />
          ))}
        </div>
        <div className="container" style={{ position: 'relative' }}>
          <p style={{ fontFamily: 'var(--font-urdu)', color: 'rgba(255,255,255,0.5)', fontSize: '1rem', marginBottom: '12px' }}>ایک قدم آگے بڑھائیں</p>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'clamp(2rem, 4vw, 3rem)', color: 'white', marginBottom: '16px' }}>
            Ready to Make History?
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.72)', fontSize: '1.05rem', maxWidth: '500px', margin: '0 auto 36px', lineHeight: 1.8 }}>
            Join thousands of Pakistanis building a more peaceful, educated, and empowered nation — one community at a time.
          </p>
          <Link to="/register" style={{
            display: 'inline-flex', alignItems: 'center', gap: '10px',
            background: 'linear-gradient(135deg, #c9a84c, #e8c96d)',
            color: '#0d4f2e', padding: '16px 36px', borderRadius: '14px',
            fontWeight: 800, fontSize: '1rem',
            boxShadow: '0 6px 28px rgba(201,168,76,0.45)', transition: 'var(--transition)',
          }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 10px 36px rgba(201,168,76,0.55)'; }}
            onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '0 6px 28px rgba(201,168,76,0.45)'; }}>
            Become a Volunteer <ArrowRight size={18} />
          </Link>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.78rem', marginTop: '20px' }}>
            For questions, contact us at <span style={{ color: 'var(--gold-light)' }}>volunteer@upao.gov.pk</span>
          </p>
        </div>
      </section>
    </div>
  );
}
