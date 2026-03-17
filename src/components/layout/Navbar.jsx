import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, LogOut, User, Globe, ChevronDown } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const navLinks = [
  { label: 'Home', urdu: 'ہوم', path: '/' },
  { label: 'About Us', urdu: 'ہمارے بارے میں', path: '/about' },
  { label: 'Programs', urdu: 'پروگرام', path: '/services' },
  { label: 'How We Work', urdu: 'ہمارا طریقہ', path: '/how-we-work' },
  { label: 'Gallery', urdu: 'گیلری', path: '/gallery' },
  // { label: 'News & Events', urdu: 'خبریں', path: '/events' },
  // { label: 'Volunteer', urdu: 'رضاکار', path: '/volunteer' },
  { label: 'Contact', urdu: 'رابطہ', path: '/contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [lang, setLang] = useState('en');
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [location]);

  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
      background: scrolled ? 'white' : 'white',
      backdropFilter: 'blur(20px)',
      boxShadow: scrolled ? '0 2px 28px rgba(13,79,46,0.14)' : '0 1px 0 rgba(26,122,70,0.08)',
      transition: 'all 0.3s ease',
    }}>
      {/* Top government strip */}
      <div style={{ background: 'linear-gradient(90deg, #0a3d23 0%, #0d4f2e 50%, #0a3d23 100%)', padding: '5px 0' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.8)', letterSpacing: '0.05em' }}>
              🇵🇰&nbsp; Government of Pakistan &nbsp;|&nbsp; Ministry of Peace & National Harmony
            </span>
          </div>
          <div style={{ display: 'flex', gap: '16px', alignItems: 'center', flexShrink: 0 }}>
            <button onClick={() => setLang(l => l === 'en' ? 'ur' : 'en')}
              style={{ background: 'none', border: '1px solid rgba(255,255,255,0.25)', borderRadius: '4px', color: 'rgba(255,255,255,0.85)', fontSize: '0.68rem', padding: '2px 8px', display: 'flex', alignItems: 'center', gap: '4px', cursor: 'pointer', fontFamily: 'inherit', fontWeight: 600 }}>
              <Globe size={10} /> {lang === 'en' ? 'اردو' : 'English'}
            </button>
            <a href="tel:+92511234567" style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.68rem' }}>📞 +92-51-123-4567</a>
          </div>
        </div>
      </div>

      {/* Main navbar */}
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 1.5rem', gap: '12px' }}>
        {/* Brand */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', flexShrink: 0 }}>
           <div style={{
            width: 44, height: 44, borderRadius: '50%',
            background: 'linear-gradient(135deg, #0d4f2e, #1a7a46)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 2px 12px rgba(26,122,70,0.3)', fontSize: '1.3rem', color:"white",
          }}>  
            <img src="/logo.jpeg" alt="pic" />
          </div> 
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '0.95rem', color: 'var(--green-dark)', lineHeight: 1.2, letterSpacing: '-0.01em' }}>
              {lang === 'en' ? 'UPAO' : 'یو پی اے او'}
            </div>
            <div style={{ fontSize: '0.58rem', color: 'var(--gray-500)', letterSpacing: '0.02em', lineHeight: 1.3, maxWidth: '160px' }}>
              {lang === 'en' ? 'Unity Peace Awareness Organization' : 'اتحاد امن آگاہی تنظیم'}
            </div>
          </div>
        </Link>

        {/* Desktop nav links */}
        <ul style={{ display: 'flex', gap: '2px', alignItems: 'center', listStyle: 'none', flex: 1, justifyContent: 'center' }} className="desktop-nav">
          {navLinks.map(link => {
            const isActive = location.pathname === link.path;
            return (
              <li key={link.path}>
                <Link to={link.path} style={{
                  padding: '7px 10px', borderRadius: '8px', fontSize: '0.78rem', fontWeight: 600,
                  color: isActive ? 'var(--green-main)' : 'var(--gray-700)',
                  background: isActive ? 'var(--green-light)' : 'transparent',
                  transition: 'var(--transition)', display: 'block', whiteSpace: 'nowrap',
                  fontFamily: lang === 'ur' ? 'var(--font-urdu)' : 'inherit',
                }}
                  onMouseEnter={e => { if (!isActive) { e.target.style.background = 'var(--green-light)'; e.target.style.color = 'var(--green-main)'; } }}
                  onMouseLeave={e => { if (!isActive) { e.target.style.background = 'transparent'; e.target.style.color = 'var(--gray-700)'; } }}
                >
                  {lang === 'en' ? link.label : link.urdu}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Auth buttons + hamburger */}
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexShrink: 0 }}>
          {user ? (
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '7px 12px', background: 'var(--green-light)', borderRadius: '8px' }}>
                <div style={{ width: 24, height: 24, borderRadius: '50%', background: 'var(--green-main)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', color: 'white', fontWeight: 700 }}>
                  {user.name?.[0]?.toUpperCase()}
                </div>
                <Link to="/dashboard" style={{ fontSize: '0.8rem', color: 'var(--green-dark)', fontWeight: 700, textDecoration: 'none' }} className="username">
                  {user.name?.split(' ')[0]}
                </Link>
              </div>
              <button onClick={handleLogout} style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '8px 14px', borderRadius: '8px', border: '1px solid var(--gray-200)', background: 'white', fontSize: '0.78rem', fontWeight: 600, color: 'var(--gray-700)', cursor: 'pointer', transition: 'var(--transition)' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--green-light)'; e.currentTarget.style.background = 'var(--gray-100)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--gray-200)'; e.currentTarget.style.background = 'white'; }}>
                <LogOut size={13} /> <span className="logout-label">Logout</span>
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', gap: '7px' }} className="auth-btns">
              {/* <Link to="/login" style={{ padding: '8px 16px', borderRadius: '8px', border: '1.5px solid var(--green-main)', color: 'var(--green-main)', fontSize: '0.8rem', fontWeight: 700, transition: 'var(--transition)', whiteSpace: 'nowrap' }}
                onMouseEnter={e => { e.target.style.background = 'var(--green-light)'; }}
                onMouseLeave={e => { e.target.style.background = 'transparent'; }}>
                Login
              </Link> */}
              <Link to="/contact" style={{ padding: '8px 16px', borderRadius: '8px', background: 'linear-gradient(135deg, #1a7a46, #0d4f2e)', color: 'white', fontSize: '0.8rem', fontWeight: 700, boxShadow: '0 2px 10px rgba(26,122,70,0.3)', transition: 'var(--transition)', whiteSpace: 'nowrap' }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-1px)'; e.currentTarget.style.boxShadow = '0 4px 16px rgba(26,122,70,0.4)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '0 2px 10px rgba(26,122,70,0.3)'; }}>
                Join Us
              </Link>
            </div>
          )}

          {/* Hamburger */}
          <button onClick={() => setOpen(!open)} className="hamburger" style={{ background: 'none', border: 'none', padding: '8px', color: 'var(--green-dark)', display: 'none', cursor: 'pointer' }}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div style={{ background: 'white', borderTop: '1px solid var(--green-light)', padding: '12px 24px 24px', animation: 'fadeInUp 0.22s ease' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px' }}>
            {navLinks.map(link => (
              <Link key={link.path} to={link.path} style={{
                display: 'block', padding: '10px 12px', borderRadius: '8px',
                color: location.pathname === link.path ? 'var(--green-main)' : 'var(--gray-700)',
                background: location.pathname === link.path ? 'var(--green-light)' : 'transparent',
                fontWeight: 600, fontSize: '0.85rem',
              }}>
                {lang === 'en' ? link.label : link.urdu}
              </Link>
            ))}
          </div>
          <div style={{ display: 'flex', gap: '8px', marginTop: '16px', paddingTop: '16px', borderTop: '1px solid var(--gray-100)' }}>
            {user ? (
              <button onClick={handleLogout} style={{ flex: 1, padding: '11px', border: '1px solid var(--gray-200)', borderRadius: '8px', background: 'white', fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit', fontSize: '0.88rem', color: 'var(--gray-700)' }}>
                Logout
              </button>
            ) : (
              <>
                <Link to="/login" style={{ flex: 1, textAlign: 'center', padding: '11px', border: '1.5px solid var(--green-main)', borderRadius: '8px', color: 'var(--green-main)', fontWeight: 700, fontSize: '0.88rem' }}>Login</Link>
                <Link to="/register" style={{ flex: 1, textAlign: 'center', padding: '11px', background: 'linear-gradient(135deg, #1a7a46, #0d4f2e)', borderRadius: '8px', color: 'white', fontWeight: 700, fontSize: '0.88rem' }}>Join Us</Link>
              </>
            )}
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 1024px) {
          .desktop-nav { display: none !important; }
          .hamburger { display: flex !important; }
          .username { display: none !important; }
          .logout-label { display: none !important; }
          .auth-btns { display: none !important; }
        }
      `}</style>
    </nav>
  );
}
