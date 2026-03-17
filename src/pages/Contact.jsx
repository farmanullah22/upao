import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

function AnimBox({ children, delay = 0, style = {} }) {
  const [ref, vis] = useScrollAnimation();
  return <div ref={ref} style={{ opacity: vis ? 1 : 0, transform: vis ? 'none' : 'translateY(28px)', transition: `all 0.7s ease ${delay}s`, ...style }}>{children}</div>;
}

const inputStyle = {
  width: '100%', padding: '12px 16px', borderRadius: '10px',
  border: '1.5px solid var(--gray-200)', fontSize: '0.92rem',
  fontFamily: 'inherit', outline: 'none', transition: 'var(--transition)',
  background: 'white',
};

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '',city: '', province : '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);

  try {
    const response = await fetch("https://localhost:7077/api/Contact/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(form)
    });

    if (!response.ok) {
      const errText = await response.text();
      throw new Error(`Server error: ${errText}`);
    }

    // reset form & show success
    setSubmitted(true);
    setForm({ name: '', email: '', phone: '', subject: '', message: '', city: '', province: '' });

  } catch (error) {
    console.error("Error submitting form:", error);
    alert("Failed to submit form. Please try again.");
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="page-wrapper" style={{ paddingTop: '90px' }}>
      {/* Hero */}
      <section style={{ background: 'linear-gradient(160deg, #041f12, #0d4f2e)', padding: '80px 0 120px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div className="container" style={{ position: 'relative' }}>
          <span className="badge" style={{ background: 'rgba(201,168,76,0.15)', color: 'var(--gold-light)', border: '1px solid rgba(201,168,76,0.3)', marginBottom: '20px' }}>Get In Touch</span>
          <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'clamp(2rem, 4vw, 3.5rem)', color: 'white', marginBottom: '12px' }}>Contact Us</h1>
          <p style={{ fontFamily: 'var(--font-urdu)', color: 'rgba(255,255,255,0.5)', marginBottom: '12px', direction: 'rtl' }}>ہم سے رابطہ کریں</p>
          <p style={{ color: 'rgba(255,255,255,0.7)', maxWidth: '520px', margin: '0 auto' }}>We'd love to hear from you. Reach out for partnerships, volunteer inquiries, or any questions about our work.</p>
        </div>
        <div style={{ position: 'absolute', bottom: -1, left: 0, right: 0 }}>
          <svg viewBox="0 0 1440 60" fill="none"><path d="M0,30 C360,60 720,0 1080,30 C1260,45 1380,20 1440,30 L1440,60 L0,60 Z" fill="white" /></svg>
        </div>
      </section>

      <section className="section-pad" style={{ background: 'white' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '64px', alignItems: 'start' }}>
            {/* Info */}
            <div>
              <AnimBox>
                <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.8rem', color: 'var(--gray-900)', marginBottom: '12px' }}>Our Offices</h2>
                <p style={{ color: 'var(--gray-500)', marginBottom: '32px', lineHeight: 1.8, fontSize: '0.92rem' }}>Visit us at our main office in Islamabad or reach out to our provincial chapters across Pakistan.</p>
              </AnimBox>

              {[
                { icon: MapPin, title: 'Head Office', info: 'Constitution Avenue, Islamabad, Pakistan', sub: 'Islamic Republic of Pakistan' },
                { icon: Phone, title: 'WhatsApp', info: '03138581070', sub: 'Fax: +92-3138581070' },
                { icon: Phone, title: 'Phone', info: '03009527146', sub: 'Fax: +92-3009527146' },
                { icon: Mail, title: 'Email', info: 'habiburehman0313v@gmail.com', sub: 'habiburehman0313v@gmail.com' },
                { icon: Clock, title: 'Office Hours', info: 'Monday – Friday: 9:00 AM – 5:00 PM', sub: 'Saturday: 10:00 AM – 2:00 PM' },
              ].map(({ icon: Icon, title, info, sub }, i) => (
                <AnimBox key={i} delay={i * 0.1}>
                  <div style={{ display: 'flex', gap: '16px', marginBottom: '24px', padding: '20px', background: 'var(--green-pale)', borderRadius: 'var(--radius-md)', border: '1px solid var(--green-light)' }}>
                    <div style={{ width: 44, height: 44, borderRadius: '12px', background: 'var(--green-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Icon size={18} style={{ color: 'var(--green-main)' }} />
                    </div>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '0.85rem', color: 'var(--green-dark)', marginBottom: '4px' }}>{title}</div>
                      <div style={{ color: 'var(--gray-700)', fontSize: '0.88rem' }}>{info}</div>
                      <div style={{ color: 'var(--gray-500)', fontSize: '0.8rem', marginTop: '2px' }}>{sub}</div>
                    </div>
                  </div>
                </AnimBox>
              ))}

              {/* <AnimBox delay={0.5}>
                <div style={{ padding: '20px', background: 'var(--gold-pale)', borderRadius: 'var(--radius-md)', border: '1px solid rgba(201,168,76,0.25)' }}>
                  <h4 style={{ fontWeight: 700, color: 'var(--gold-dark)', marginBottom: '12px', fontSize: '0.9rem' }}>Provincial Chapters</h4>
                  {['Punjab – Lahore: +92-42-123-4567', 'Sindh – Karachi: +92-21-123-4567', 'KPK – Peshawar: +92-91-123-4567', 'Balochistan – Quetta: +92-81-123-4567'].map((ch, i) => (
                    <div key={i} style={{ color: 'var(--gray-600)', fontSize: '0.82rem', padding: '6px 0', borderBottom: i < 3 ? '1px solid rgba(201,168,76,0.15)' : 'none' }}>{ch}</div>
                  ))}
                </div>
              </AnimBox> */}
            </div>

            {/* Form */}
            <AnimBox delay={0.2}>
              <div style={{ background: 'white', borderRadius: 'var(--radius-xl)', padding: '40px', boxShadow: 'var(--shadow-lg)', border: '1px solid var(--gray-200)' }}>
                {submitted ? (
                  <div style={{ textAlign: 'center', padding: '40px 0' }}>
                    <div style={{ width: 72, height: 72, borderRadius: '50%', background: 'var(--green-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
                      <CheckCircle size={36} style={{ color: 'var(--green-main)' }} />
                    </div>
                    <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.5rem', color: 'var(--gray-900)', marginBottom: '12px' }}>Message Sent!</h3>
                    <p style={{ color: 'var(--gray-500)', marginBottom: '24px' }}>Thank you for reaching out. Our team will respond within 24-48 hours.</p>
                    <button onClick={() => { setSubmitted(false); setForm({ name: '', email: '', phone: '', subject: '', message: '' }); }} style={{ padding: '10px 24px', background: 'var(--green-main)', color: 'white', border: 'none', borderRadius: '8px', fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit' }}>
                      Send Another
                    </button>
                  </div>
                ) : (
                  <>
                    <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.6rem', color: 'var(--gray-900)', marginBottom: '8px' }}>Send Us a Message</h2>
                    <p style={{ color: 'var(--gray-500)', marginBottom: '28px', fontSize: '0.9rem' }}>Fill out the form below and we'll get back to you promptly.</p>
                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                        <div>
                          <label style={{ display: 'block', fontWeight: 600, fontSize: '0.83rem', color: 'var(--gray-700)', marginBottom: '8px' }}>Full Name *</label>
                          <input value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} required placeholder="Your name" style={inputStyle}
                            onFocus={e => e.target.style.borderColor = 'var(--green-main)'}
                            onBlur={e => e.target.style.borderColor = 'var(--gray-200)'} />
                        </div>
                        <div>
                          <label style={{ display: 'block', fontWeight: 600, fontSize: '0.83rem', color: 'var(--gray-700)', marginBottom: '8px' }}>Email *</label>
                          <input type="email" value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} required placeholder="Your email" style={inputStyle}
                            onFocus={e => e.target.style.borderColor = 'var(--green-main)'}
                            onBlur={e => e.target.style.borderColor = 'var(--gray-200)'} />
                        </div>
                      </div>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                        <div>
                          <label style={{ display: 'block', fontWeight: 600, fontSize: '0.83rem', color: 'var(--gray-700)', marginBottom: '8px' }}>Province *</label>
                          <input
                            value={form.province}
                            onChange={e => setForm(p => ({ ...p, province: e.target.value }))} 
                            required
                            placeholder="Province"
                            style={inputStyle}
                            onFocus={e => e.target.style.borderColor = 'var(--green-main)'}
                            onBlur={e => e.target.style.borderColor = 'var(--gray-200)'}
                          />
                        </div>

                        <div>
                          <label style={{ display: 'block', fontWeight: 600, fontSize: '0.83rem', color: 'var(--gray-700)', marginBottom: '8px' }}>City *</label>
                          <input
                            value={form.city} 
                            onChange={e => setForm(p => ({ ...p, city: e.target.value }))} 
                            required
                            placeholder="City"
                            style={inputStyle}
                            onFocus={e => e.target.style.borderColor = 'var(--green-main)'}
                            onBlur={e => e.target.style.borderColor = 'var(--gray-200)'}
                          />
                        </div>  
                      </div>
                      <div>
                        <label style={{ display: 'block', fontWeight: 600, fontSize: '0.83rem', color: 'var(--gray-700)', marginBottom: '8px' }}>Phone Number</label>
                        <input value={form.phone} onChange={e => setForm(p => ({ ...p, phone: e.target.value }))} placeholder="+92-XXX-XXXXXXX" style={inputStyle}
                          onFocus={e => e.target.style.borderColor = 'var(--green-main)'}
                          onBlur={e => e.target.style.borderColor = 'var(--gray-200)'} />
                      </div>
                      <div>
                        <label style={{ display: 'block', fontWeight: 600, fontSize: '0.83rem', color: 'var(--gray-700)', marginBottom: '8px' }}>Subject *</label>
                        <select value={form.subject} onChange={e => setForm(p => ({ ...p, subject: e.target.value }))} required style={inputStyle}
                          onFocus={e => e.target.style.borderColor = 'var(--green-main)'}
                          onBlur={e => e.target.style.borderColor = 'var(--gray-200)'}>
                          <option value="">Select a subject</option>
                          <option>Volunteer Inquiry</option>
                          <option>Partnership Proposal</option>
                          <option>Program Information</option>
                          <option>Media & Press</option>
                          <option>Donation</option>
                          <option>General Inquiry</option>
                        </select>
                      </div>
                      <div>
                        <label style={{ display: 'block', fontWeight: 600, fontSize: '0.83rem', color: 'var(--gray-700)', marginBottom: '8px' }}>Message *</label>
                        <textarea value={form.message} onChange={e => setForm(p => ({ ...p, message: e.target.value }))} required rows={5} placeholder="Write your message here..." style={{ ...inputStyle, resize: 'vertical' }}
                          onFocus={e => e.target.style.borderColor = 'var(--green-main)'}
                          onBlur={e => e.target.style.borderColor = 'var(--gray-200)'} />
                      </div>
                      <button type="submit" disabled={loading} style={{
                        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                        padding: '14px', background: 'linear-gradient(135deg, #1a7a46, #0d4f2e)',
                        color: 'white', border: 'none', borderRadius: '10px', fontWeight: 800,
                        fontSize: '0.95rem', cursor: 'pointer', fontFamily: 'inherit',
                        boxShadow: 'var(--shadow-md)', transition: 'var(--transition)',
                        opacity: loading ? 0.8 : 1,
                      }}>
                        {loading ? 'Sending...' : <><Send size={16} /> Send Message</>}
                      </button>
                    </form>
                  </>
                )}
              </div>
            </AnimBox>
          </div>
        </div>
      </section>
    </div>
  );
}
