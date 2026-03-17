import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Twitter, Youtube, Instagram, ExternalLink } from 'lucide-react';

const quickLinks = [
  ['About Us',      '/about'],
  ['Our Programs',  '/services'],
  ['How We Work',   '/how-we-work'],
  // ['News & Events', '/events'],
  ['Gallery',       '/gallery'],
  // ['Volunteer',     '/volunteer'],
  ['Contact Us',    '/contact'],
];

const programs = [
  'Peace Awareness Campaigns',
  'Youth Leadership Program',
  'Community Welfare',
  'Education Initiatives',
  'Women Empowerment',
  'Interfaith Dialogue',
  'Green Pakistan Drive',
];

const socials = [
  { Icon: Facebook,  href: '#', label: 'Facebook'  },
  { Icon: Twitter,   href: '#', label: 'Twitter'   },
  { Icon: Youtube,   href: '#', label: 'YouTube'   },
  { Icon: Instagram, href: '#', label: 'Instagram' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer>
      {/* ── Main body ── */}
      <div style={{ background: 'linear-gradient(160deg,#0a3d23 0%,#0d4f2e 55%,#0a3d23 100%)', color: 'white', padding: '64px 0 32px' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(210px,1fr))', gap: '48px', marginBottom: '48px' }}>

            {/* ── Brand col ── */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18 }}>
                <div style={{ width: 52, height: 52, borderRadius: '50%', background: 'rgba(255,255,255,0.1)', border: '2px solid rgba(201,168,76,0.38)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.6rem' }}>☪</div>
                <div>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.1rem', color: 'var(--gold-light)' }}>UPAO</div>
                  <div style={{ fontSize: '0.66rem', color: 'rgba(255,255,255,0.52)', lineHeight: 1.35 }}>Unity Peace Awareness Organization</div>
                </div>
              </div>

              <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.84rem', lineHeight: 1.85, marginBottom: 16 }}>
                A Government of Pakistan initiative fostering peace, harmony, and sustainable development across all provinces and communities.
              </p>

              <p style={{ fontFamily: 'var(--font-urdu)', direction: 'rtl', textAlign: 'right', color: 'rgba(255,255,255,0.38)', fontSize: '0.82rem', lineHeight: 2.1, marginBottom: 20 }}>
                پاکستان سرکار کا امن اور ہم آہنگی کا ادارہ
              </p>

              {/* Social icons */}
              <div style={{ display: 'flex', gap: 8 }}>
                {socials.map(({ Icon, href, label }) => (
                  <a key={label} href={href} aria-label={label} style={{ width: 36, height: 36, borderRadius: 9, background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.11)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(255,255,255,0.6)', transition: 'var(--transition)' }}
                    onMouseEnter={e => { e.currentTarget.style.background = 'rgba(201,168,76,0.18)'; e.currentTarget.style.borderColor = 'rgba(201,168,76,0.4)'; e.currentTarget.style.color = 'var(--gold-light)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                    onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.07)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.11)'; e.currentTarget.style.color = 'rgba(255,255,255,0.6)'; e.currentTarget.style.transform = ''; }}>
                    <Icon size={15} />
                  </a>
                ))}
              </div>
            </div>

            {/* ── Quick links ── */}
            <div>
              <h4 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '0.98rem', color: 'var(--gold-light)', marginBottom: 20, paddingBottom: 10, borderBottom: '1px solid rgba(255,255,255,0.08)' }}>Quick Links</h4>
              <ul>
                {quickLinks.map(([label, path]) => (
                  <li key={path} style={{ marginBottom: 10 }}>
                    <Link to={path} style={{ color: 'rgba(255,255,255,0.58)', fontSize: '0.84rem', display: 'flex', alignItems: 'center', gap: 8, transition: 'var(--transition)' }}
                      onMouseEnter={e => { e.currentTarget.style.color = 'var(--gold-light)'; e.currentTarget.style.paddingLeft = '4px'; }}
                      onMouseLeave={e => { e.currentTarget.style.color = 'rgba(255,255,255,0.58)'; e.currentTarget.style.paddingLeft = '0'; }}>
                      <span style={{ color: 'var(--gold-main)', fontSize: '0.55rem' }}>◆</span>{label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* ── Programs ── */}
            <div>
              <h4 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '0.98rem', color: 'var(--gold-light)', marginBottom: 20, paddingBottom: 10, borderBottom: '1px solid rgba(255,255,255,0.08)' }}>Our Programs</h4>
              <ul>
                {programs.map(item => (
                  <li key={item} style={{ marginBottom: 10, display: 'flex', alignItems: 'center', gap: 8, color: 'rgba(255,255,255,0.58)', fontSize: '0.84rem' }}>
                    <span style={{ color: 'var(--gold-main)', fontSize: '0.55rem' }}>◆</span>{item}
                  </li>
                ))}
              </ul>
            </div>

            {/* ── Contact ── */}
            <div>
              <h4 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '0.98rem', color: 'var(--gold-light)', marginBottom: 20, paddingBottom: 10, borderBottom: '1px solid rgba(255,255,255,0.08)' }}>Contact Us</h4>

              {[
                [MapPin, 'Constitution Avenue, Islamabad, Pakistan'],
                [Phone,  '+92-51-123-4567'],
                [Mail,   'info@upao.gov.pk'],
              ].map(([Icon, text], i) => (
                <div key={i} style={{ display: 'flex', gap: 10, marginBottom: 14, alignItems: 'flex-start' }}>
                  <Icon size={14} style={{ color: 'var(--gold-main)', flexShrink: 0, marginTop: 3 }} />
                  <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.82rem', lineHeight: 1.55 }}>{text}</span>
                </div>
              ))}

              <div style={{ marginTop: 20, padding: '14px 16px', background: 'rgba(201,168,76,0.09)', border: '1px solid rgba(201,168,76,0.2)', borderRadius: 10 }}>
                <p style={{ color: 'var(--gold-light)', fontSize: '0.78rem', fontWeight: 700, marginBottom: 5 }}>Office Hours</p>
                <p style={{ color: 'rgba(255,255,255,0.52)', fontSize: '0.76rem', lineHeight: 1.6 }}>Mon – Fri: 9:00 AM – 5:00 PM<br/>Saturday: 10:00 AM – 2:00 PM</p>
              </div>

              {/* Govt verification */}
              <div style={{ marginTop: 14, display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.3)', fontWeight: 600 }}>🇵🇰 Registered NGO — Reg. 2847/NGO/2019</span>
              </div>
            </div>
          </div>

          {/* Gold divider */}
          <div style={{ height: 1, background: 'linear-gradient(90deg,transparent,rgba(201,168,76,0.3),transparent)', marginBottom: 24 }} />

          {/* Bottom bar */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
            <p style={{ color: 'rgba(255,255,255,0.38)', fontSize: '0.75rem' }}>
              © {year} Unity Peace Awareness Organization – Government of Pakistan. All Rights Reserved.
            </p>
            <div style={{ display: 'flex', gap: 16 }}>
              {['Privacy Policy', 'Terms of Use', 'Disclaimer'].map(item => (
                <a key={item} href="#" style={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.73rem', transition: 'color 0.2s' }}
                  onMouseEnter={e => e.target.style.color = 'var(--gold-light)'}
                  onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.35)'}>
                  {item}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
