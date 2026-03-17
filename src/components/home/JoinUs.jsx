// import { useState } from "react";
// import { Send } from "lucide-react";

// export default function JoinUs() {

//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     city: "",
//     message: ""
//   });

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log(form);
//   };

//   return (
//     <section className="py-28 bg-gradient-to-b from-green-900 via-green-800 to-green-900 relative overflow-hidden">

//       <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">

//         {/* LEFT CONTENT */}
//         <div className="max-w-lg text-white">

//           <span className="inline-block px-6 py-2 text-xs font-semibold tracking-[0.25em] text-green-900 bg-yellow-400 rounded-full">
//             VOLUNTEER
//           </span>

//           <h2 className="text-5xl font-bold mt-6 leading-tight">
//             Join Our Mission
//           </h2>

//           <div className="w-24 h-[3px] bg-yellow-400 mt-6 rounded-full"></div>

//           <p className="text-green-100 mt-8 text-lg leading-relaxed">
//             Become part of a movement dedicated to building peace,
//             empowering youth, and strengthening communities across Pakistan.
//           </p>

//           <p className="text-green-200 mt-6 text-sm leading-relaxed">
//             Our volunteers organize programs, support local communities,
//             and inspire positive change. Join us and help shape a better future.
//           </p>

//         </div>


//         {/* FORM CARD */}
//         <form
//           onSubmit={handleSubmit}
//           className="relative bg-white rounded-3xl shadow-2xl p-12 space-y-7"
//         >

//           {/* subtle top accent */}
//           <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-400 rounded-t-3xl"></div>

//           <h3 className="text-2xl font-semibold text-gray-900 mb-2">
//             Volunteer Application
//           </h3>


//           <div className="grid md:grid-cols-2 gap-6">

//             {/* Name */}
//             <div className="relative group">
//               <input
//                 name="name"
//                 onChange={handleChange}
//                 placeholder=" "
//                 className="peer w-full px-4 pt-5 pb-3 border border-gray-300 rounded-xl outline-none transition-all focus:border-green-600 focus:ring-2 focus:ring-green-100 hover:border-green-500"
//               />
//               <label className="absolute left-4 top-2 text-xs text-gray-500 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:text-gray-400 peer-focus:top-2 peer-focus:text-xs peer-focus:text-green-600">
//                 Full Name
//               </label>
//             </div>


//             {/* Email */}
//             <div className="relative group">
//               <input
//                 name="email"
//                 onChange={handleChange}
//                 placeholder=" "
//                 className="peer w-full px-4 pt-5 pb-3 border border-gray-300 rounded-xl outline-none transition-all focus:border-green-600 focus:ring-2 focus:ring-green-100 hover:border-green-500"
//               />
//               <label className="absolute left-4 top-2 text-xs text-gray-500 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:text-gray-400 peer-focus:top-2 peer-focus:text-xs peer-focus:text-green-600">
//                 Email Address
//               </label>
//             </div>


//             {/* Phone */}
//             <div className="relative group">
//               <input
//                 name="phone"
//                 onChange={handleChange}
//                 placeholder=" "
//                 className="peer w-full px-4 pt-5 pb-3 border border-gray-300 rounded-xl outline-none transition-all focus:border-green-600 focus:ring-2 focus:ring-green-100 hover:border-green-500"
//               />
//               <label className="absolute left-4 top-2 text-xs text-gray-500 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:text-gray-400 peer-focus:top-2 peer-focus:text-xs peer-focus:text-green-600">
//                 Phone Number
//               </label>
//             </div>


//             {/* City */}
//             <div className="relative group">
//               <input
//                 name="city"
//                 onChange={handleChange}
//                 placeholder=" "
//                 className="peer w-full px-4 pt-5 pb-3 border border-gray-300 rounded-xl outline-none transition-all focus:border-green-600 focus:ring-2 focus:ring-green-100 hover:border-green-500"
//               />
//               <label className="absolute left-4 top-2 text-xs text-gray-500 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:text-gray-400 peer-focus:top-2 peer-focus:text-xs peer-focus:text-green-600">
//                 City
//               </label>
//             </div>

//           </div>


//           {/* Message */}
//           <div className="relative">
//             <textarea
//               name="message"
//               rows="4"
//               onChange={handleChange}
//               placeholder=" "
//               className="peer w-full px-4 pt-6 pb-3 border border-gray-300 rounded-xl outline-none transition-all focus:border-green-600 focus:ring-2 focus:ring-green-100 hover:border-green-500"
//             />
//             <label className="absolute left-4 top-2 text-xs text-gray-500 transition-all peer-placeholder-shown:top-5 peer-placeholder-shown:text-sm peer-placeholder-shown:text-gray-400 peer-focus:top-2 peer-focus:text-xs peer-focus:text-green-600">
//               Why do you want to join?
//             </label>
//           </div>


//           {/* BUTTON */}
//           <button
//             type="submit"
//             className="w-full mt-4 flex items-center justify-center gap-3 bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-400 text-green-900 font-semibold py-4 rounded-xl shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl active:scale-95"
//           >
//             Submit Application
//             <Send size={18}/>
//           </button>

//         </form>

//       </div>

//     </section>
//   );
// }



import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, UserPlus, AlertCircle, CheckCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const inputStyle = (focused) => ({
  width: '100%', padding: '12px 16px', borderRadius: '10px',
  border: `1.5px solid ${focused ? 'var(--green-main)' : 'var(--gray-200)'}`,
  fontSize: '0.9rem', fontFamily: 'inherit', outline: 'none',
  transition: 'border-color 0.2s', background: 'white',
  boxShadow: focused ? '0 0 0 3px rgba(26,122,70,0.1)' : 'none',
});

const interests = ['Peace Campaigns', 'Youth Programs', 'Education', 'Community Welfare', 'Environmental', 'Media & Communications'];

export default function JoinUs() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', province: '', city: '', password: '', confirm: '', interests: [], cnic: '' });
  const [show, setShow] = useState({ pass: false, confirm: false });
  const [focused, setFocused] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1);
  const { register } = useAuth();
  const navigate = useNavigate();

  const toggleInterest = (item) => {
    setForm(p => ({ ...p, interests: p.interests.includes(item) ? p.interests.filter(i => i !== item) : [...p.interests, item] }));
  };

  const nextStep = (e) => {
    e.preventDefault();
    if (step === 1) {
      if (!form.name || !form.email || !form.phone) { setError('Please fill all required fields.'); return; }
      setError(''); setStep(2);
    } else if (step === 2) {
      if (!form.password || form.password.length < 8) { setError('Password must be at least 8 characters.'); return; }
      if (form.password !== form.confirm) { setError('Passwords do not match.'); return; }
      setError(''); handleSubmit();
    }
  };

  const handleSubmit = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    const result = register(form);
    setLoading(false);
    if (result.success) navigate('/dashboard');
    else setError(result.error);
  };

  return (
    <div className="page-wrapper" style={{ minHeight: '100vh', background: 'linear-gradient(160deg, #041f12, #0d4f2e 50%, #1a7a46)', paddingTop: '40px', padding: '90px 1.5rem 40px', display: 'flex', alignItems: 'center' }}>
      <div style={{ width: '100%', maxWidth: '540px', margin: '0 auto' }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: '28px' }}>
          {/* <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'rgba(255,255,255,0.1)', border: '2px solid rgba(201,168,76,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', margin: '0 auto 14px' }}>☪</div> */}
          <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.3rem', color: 'var(--gold-light)', marginBottom: '4px' }}>Join UPAO</h1>
          <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.82rem' }}>Become a volunteer for a peaceful Pakistan</p>
        </div>

        {/* Progress */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: '24px' }}>
          {[1, 2].map(s => (
            <div key={s} style={{ flex: 1, height: '4px', borderRadius: '4px', background: step >= s ? 'var(--gold-main)' : 'rgba(255,255,255,0.2)', transition: 'background 0.3s' }} />
          ))}
        </div>

        <div style={{ background: 'white', borderRadius: 'var(--radius-xl)', padding: '36px', boxShadow: '0 24px 80px rgba(0,0,0,0.3)' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.5rem', color: 'var(--gray-900)', marginBottom: '4px' }}>
            {step === 1 ? 'Personal Information' : 'Account Setup'}
          </h2>
          <p style={{ color: 'var(--gray-500)', fontSize: '0.85rem', marginBottom: '24px' }}>Step {step} of 2</p>

          {error && (
            <div style={{ display: 'flex', gap: '10px', alignItems: 'center', background: '#fff2f2', border: '1px solid #ffd0d0', borderRadius: '10px', padding: '12px 14px', marginBottom: '20px', color: '#c00' }}>
              <AlertCircle size={16} />
              <span style={{ fontSize: '0.83rem' }}>{error}</span>
            </div>
          )}

          <form onSubmit={nextStep} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {step === 1 && (
              <>
                <div>
                  <label style={{ display: 'block', fontWeight: 700, fontSize: '0.82rem', color: 'var(--gray-700)', marginBottom: '7px' }}>Full Name *</label>
                  <input value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} required placeholder="Muhammad Ali Khan" style={inputStyle(focused === 'name')} onFocus={() => setFocused('name')} onBlur={() => setFocused('')} />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  <div>
                    <label style={{ display: 'block', fontWeight: 700, fontSize: '0.82rem', color: 'var(--gray-700)', marginBottom: '7px' }}>Email *</label>
                    <input type="email" value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} required placeholder="email@example.com" style={inputStyle(focused === 'email')} onFocus={() => setFocused('email')} onBlur={() => setFocused('')} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontWeight: 700, fontSize: '0.82rem', color: 'var(--gray-700)', marginBottom: '7px' }}>Phone *</label>
                    <input value={form.phone} onChange={e => setForm(p => ({ ...p, phone: e.target.value }))} required placeholder="+92-3XX-XXXXXXX" style={inputStyle(focused === 'phone')} onFocus={() => setFocused('phone')} onBlur={() => setFocused('')} />
                  </div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  <div>
                    <label style={{ display: 'block', fontWeight: 700, fontSize: '0.82rem', color: 'var(--gray-700)', marginBottom: '7px' }}>Province</label>
                    <select value={form.province} onChange={e => setForm(p => ({ ...p, province: e.target.value }))} style={inputStyle(focused === 'prov')} onFocus={() => setFocused('prov')} onBlur={() => setFocused('')}>
                      <option value="">Select Province</option>
                      {['Punjab', 'Sindh', 'KPK', 'Balochistan', 'Islamabad', 'AJK', 'GB'].map(p => <option key={p}>{p}</option>)}
                    </select>
                  </div>
                  <div>
                    <label style={{ display: 'block', fontWeight: 700, fontSize: '0.82rem', color: 'var(--gray-700)', marginBottom: '7px' }}>City</label>
                    <input value={form.city} onChange={e => setForm(p => ({ ...p, city: e.target.value }))} placeholder="Your city" style={inputStyle(focused === 'city')} onFocus={() => setFocused('city')} onBlur={() => setFocused('')} />
                  </div>
                </div>
                <div>
                  <label style={{ display: 'block', fontWeight: 700, fontSize: '0.82rem', color: 'var(--gray-700)', marginBottom: '10px' }}>Areas of Interest</label>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {interests.map(item => (
                      <button type="button" key={item} onClick={() => toggleInterest(item)} style={{
                        padding: '6px 14px', borderRadius: '100px', border: '1.5px solid',
                        borderColor: form.interests.includes(item) ? 'var(--green-main)' : 'var(--gray-200)',
                        background: form.interests.includes(item) ? 'var(--green-light)' : 'white',
                        color: form.interests.includes(item) ? 'var(--green-dark)' : 'var(--gray-600)',
                        fontSize: '0.78rem', fontWeight: 600, cursor: 'pointer', transition: 'var(--transition)',
                      }}>
                        {form.interests.includes(item) && <CheckCircle size={11} style={{ marginRight: 4, verticalAlign: 'middle' }} />}
                        {item}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <div>
                  <label style={{ display: 'block', fontWeight: 700, fontSize: '0.82rem', color: 'var(--gray-700)', marginBottom: '7px' }}>CNIC Number</label>
                  <input value={form.cnic} onChange={e => setForm(p => ({ ...p, cnic: e.target.value }))} placeholder="XXXXX-XXXXXXX-X" style={inputStyle(focused === 'cnic')} onFocus={() => setFocused('cnic')} onBlur={() => setFocused('')} />
                </div>
                <div>
                  <label style={{ display: 'block', fontWeight: 700, fontSize: '0.82rem', color: 'var(--gray-700)', marginBottom: '7px' }}>Password *</label>
                  <div style={{ position: 'relative' }}>
                    <input type={show.pass ? 'text' : 'password'} value={form.password} onChange={e => setForm(p => ({ ...p, password: e.target.value }))} required placeholder="Min. 8 characters" style={{ ...inputStyle(focused === 'pass'), paddingRight: '44px' }} onFocus={() => setFocused('pass')} onBlur={() => setFocused('')} />
                    <button type="button" onClick={() => setShow(p => ({ ...p, pass: !p.pass }))} style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--gray-500)' }}>
                      {show.pass ? <EyeOff size={17} /> : <Eye size={17} />}
                    </button>
                  </div>
                </div>
                <div>
                  <label style={{ display: 'block', fontWeight: 700, fontSize: '0.82rem', color: 'var(--gray-700)', marginBottom: '7px' }}>Confirm Password *</label>
                  <div style={{ position: 'relative' }}>
                    <input type={show.confirm ? 'text' : 'password'} value={form.confirm} onChange={e => setForm(p => ({ ...p, confirm: e.target.value }))} required placeholder="Re-enter password" style={{ ...inputStyle(focused === 'confirm'), paddingRight: '44px', borderColor: form.confirm && form.password !== form.confirm ? '#fca5a5' : focused === 'confirm' ? 'var(--green-main)' : 'var(--gray-200)' }} onFocus={() => setFocused('confirm')} onBlur={() => setFocused('')} />
                    <button type="button" onClick={() => setShow(p => ({ ...p, confirm: !p.confirm }))} style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--gray-500)' }}>
                      {show.confirm ? <EyeOff size={17} /> : <Eye size={17} />}
                    </button>
                  </div>
                </div>
                <div style={{ background: 'var(--green-pale)', border: '1px solid var(--green-light)', borderRadius: '10px', padding: '14px', fontSize: '0.8rem', color: 'var(--gray-600)', lineHeight: 1.6 }}>
                  By registering, you agree to serve as a volunteer for UPAO and uphold the values of peace, unity, and national harmony as outlined in our volunteer charter.
                </div>
              </>
            )}

            <div style={{ display: 'flex', gap: '10px', marginTop: '4px' }}>
              {step === 2 && (
                <button type="button" onClick={() => setStep(1)} style={{ padding: '12px 20px', border: '1.5px solid var(--gray-200)', borderRadius: '10px', background: 'white', fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit', fontSize: '0.9rem', color: 'var(--gray-700)' }}>
                  Back
                </button>
              )}
              <button type="submit" disabled={loading} style={{
                flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                padding: '13px', background: loading ? 'var(--gray-300)' : 'linear-gradient(135deg, #1a7a46, #0d4f2e)',
                color: loading ? 'var(--gray-500)' : 'white', border: 'none', borderRadius: '10px',
                fontWeight: 800, fontSize: '0.93rem', cursor: loading ? 'not-allowed' : 'pointer',
                fontFamily: 'inherit', boxShadow: loading ? 'none' : 'var(--shadow-md)', transition: 'var(--transition)',
              }}>
                {loading ? 'Creating Account...' : step === 1 ? 'Continue →' : <><UserPlus size={16} /> Create Account</>}
              </button>
            </div>
          </form>

          <div style={{ textAlign: 'center', marginTop: '20px', paddingTop: '20px', borderTop: '1px solid var(--gray-100)' }}>
            <span style={{ color: 'var(--gray-500)', fontSize: '0.85rem' }}>Already registered? </span>
            <Link to="/login" style={{ color: 'var(--green-main)', fontWeight: 700, fontSize: '0.85rem' }}>Sign In</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
