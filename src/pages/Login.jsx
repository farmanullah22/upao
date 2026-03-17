import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, LogIn, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const inputStyle = (focused) => ({
  width: '100%',
  padding: '13px 16px',
  borderRadius: '10px',
  border: `1.5px solid ${focused ? 'var(--green-main)' : 'var(--gray-200)'}`,
  fontSize: '0.93rem',
  fontFamily: 'inherit',
  outline: 'none',
  transition: 'border-color 0.2s',
  background: 'white',
  boxShadow: focused ? '0 0 0 3px rgba(26,122,70,0.1)' : 'none',
});

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [show, setShow] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [focused, setFocused] = useState('');
  const navigate = useNavigate();

const { login } = useAuth();

const handleSubmit = async (e) => {
  e.preventDefault();
  setError('');
  setLoading(true);

  try {
    const response = await fetch("https://localhost:7077/api/Auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    if (!response.ok) {
      const errText = await response.text();
      throw new Error(errText || "Failed to login");
    }

    const data = await response.json();
    localStorage.setItem('user', JSON.stringify(data.user));
    login(data.token, data.user); 
    navigate("/dashboard");      

  } catch (err) {
    setError(err.message || "Login failed. Please try again.");
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="page-wrapper" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', background: 'linear-gradient(160deg, #041f12, #0d4f2e 50%, #1a7a46)', paddingTop: '90px', padding: '90px 1.5rem 40px' }}>
      <div style={{ width: '100%', maxWidth: '460px', margin: '0 auto', position: 'relative' }}>
        {/* Logo & Header */}
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div style={{ width: 72, height: 72, borderRadius: '50%', background: 'rgba(255,255,255,0.1)', border: '2px solid rgba(201,168,76,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.2rem', margin: '0 auto 16px' }}>☪</div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.4rem', color: 'var(--gold-light)', marginBottom: '4px' }}>UPAO Portal</h1>
          <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.85rem' }}>Unity Peace Awareness Organization</p>
        </div>

        {/* Card */}
        <div style={{ background: 'white', borderRadius: 'var(--radius-xl)', padding: '40px', boxShadow: '0 24px 80px rgba(0,0,0,0.3)' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.7rem', color: 'var(--gray-900)', marginBottom: '6px' }}>Welcome Back</h2>
          <p style={{ color: 'var(--gray-500)', fontSize: '0.88rem', marginBottom: '28px' }}>Login to access your UPAO volunteer portal</p>

          {error && (
            <div style={{ display: 'flex', gap: '10px', alignItems: 'center', background: '#fff2f2', border: '1px solid #ffd0d0', borderRadius: '10px', padding: '12px 14px', marginBottom: '20px', color: '#c00' }}>
              <AlertCircle size={16} />
              <span style={{ fontSize: '0.85rem' }}>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <label style={{ display: 'block', fontWeight: 700, fontSize: '0.84rem', color: 'var(--gray-700)', marginBottom: '8px' }}>Email Address</label>
              <input type="email" value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} required placeholder="you@example.com"
                style={inputStyle(focused === 'email')}
                onFocus={() => setFocused('email')} onBlur={() => setFocused('')} />
            </div>

            <div>
              <label style={{ display: 'block', fontWeight: 700, fontSize: '0.84rem', color: 'var(--gray-700)', marginBottom: '8px' }}>Password</label>
              <div style={{ position: 'relative' }}>
                <input type={show ? 'text' : 'password'} value={form.password} onChange={e => setForm(p => ({ ...p, password: e.target.value }))} required placeholder="Enter your password"
                  style={{ ...inputStyle(focused === 'pass'), paddingRight: '44px' }}
                  onFocus={() => setFocused('pass')} onBlur={() => setFocused('')} />
                <button type="button" onClick={() => setShow(!show)} style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--gray-500)', padding: '4px' }}>
                  {show ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button type="submit" disabled={loading} style={{
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginTop: '4px',
              padding: '14px', background: loading ? 'var(--gray-300)' : 'linear-gradient(135deg, #1a7a46, #0d4f2e)',
              color: loading ? 'var(--gray-500)' : 'white', border: 'none', borderRadius: '10px',
              fontWeight: 800, fontSize: '0.95rem', cursor: loading ? 'not-allowed' : 'pointer',
              fontFamily: 'inherit', boxShadow: loading ? 'none' : 'var(--shadow-md)', transition: 'var(--transition)',
            }}>
              {loading ? 'Signing in...' : <><LogIn size={16} /> Sign In</>}
            </button>
          </form>

          {/* <div style={{ textAlign: 'center', marginTop: '24px', paddingTop: '24px', borderTop: '1px solid var(--gray-100)' }}>
            <span style={{ color: 'var(--gray-500)', fontSize: '0.88rem' }}>Don't have an account? </span>
            <Link to="/register" style={{ color: 'var(--green-main)', fontWeight: 700, fontSize: '0.88rem' }}>Join as Volunteer</Link>
          </div> */}
        </div>
      </div>
    </div>
  );
}