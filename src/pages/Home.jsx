import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight, Calendar, Users, Heart, BookOpen, Globe, CheckCircle } from 'lucide-react';
import { useScrollAnimation, useStaggeredAnimation } from '../hooks/useScrollAnimation';
import OurTeam from '../components/home/OurTeam';
import JoinUs from '../components/home/JoinUs';


/* ── Animated counter ─────────────────────── */
function Counter({ end, suffix = '', duration = 2000 }) {
  const [count, setCount] = useState(0);
  const [ref, visible] = useScrollAnimation(0.3);
  useEffect(() => {
    if (!visible) return;
    let start = 0;
    const step = end / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= end) { setCount(end); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [visible, end, duration]);
  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

/* ── Section header ───────────────────────── */
export function SectionHead({ badge, title, subtitle, light = false, center = true }) {
  const [ref, vis] = useScrollAnimation();
  return (
    <div ref={ref} className={vis ? 'visible' : 'hidden-anim'}
      style={{ textAlign: center ? 'center' : 'left', maxWidth: center ? 640 : '100%', margin: center ? '0 auto 52px' : '0 0 44px' }}>
      {badge && <span className={`badge${light ? ' badge-gold' : ''}`} style={{ marginBottom: 14 }}>{badge}</span>}
      <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'clamp(1.75rem,3.5vw,2.7rem)', color: light ? 'white' : 'var(--gray-900)', lineHeight: 1.18, marginBottom: 14 }}>{title}</h2>
      {subtitle && <p style={{ color: light ? 'rgba(255,255,255,0.68)' : 'var(--gray-500)', fontSize: '1.02rem', lineHeight: 1.75 }}>{subtitle}</p>}
    </div>
  );
}

/* ── Data ─────────────────────────────────── */
const stats = [
  { icon: Users,    value: 50000, suffix: '+', label: 'Lives Impacted',   color: 'var(--green-main)', bg: 'var(--green-light)'  },
  { icon: Heart,    value: 200,   suffix: '+', label: 'Peace Campaigns',  color: 'var(--gold-dark)',  bg: 'var(--gold-pale)'    },
  { icon: BookOpen, value: 120,   suffix: '+', label: 'Learning Centers', color: 'var(--green-main)', bg: 'var(--green-light)'  },
  { icon: Globe,    value: 4,     suffix: '',  label: 'Provinces Covered',color: 'var(--gold-dark)',  bg: 'var(--gold-pale)'    },
];





const partners = [
  'Ministry of Interior','NADRA','Higher Education Commission','UNDP Pakistan',
  'British Council','USAID Pakistan','UN Women','UNICEF Pakistan',
  'Ministry of Interior','NADRA','Higher Education Commission','UNDP Pakistan',
  'British Council','USAID Pakistan','UN Women','UNICEF Pakistan',
];

/* ── Component ────────────────────────────── */
export default function Home() {
  const [heroVis, setHeroVis] = useState(false);
  const [cardsRef, visCards] = useStaggeredAnimation(6);
  const [statsRef, statsVis] = useScrollAnimation(0.1);

  useEffect(() => { const t = setTimeout(() => setHeroVis(true), 80); return () => clearTimeout(t); }, []);

  const tx = (v, show) => ({ opacity: show ? 1 : 0, transform: show ? 'none' : 'translateY(28px)', transition: `all 0.8s ease ${v}s` });

  return (
    <div className="page-wrapper">

      {/* ══ HERO ══════════════════════════════════════════════════════ */}
      <section style={{ minHeight:'100vh', display:'flex', alignItems:'center', background:'linear-gradient(155deg,#041f12 0%,#0d4f2e 45%,#1a7a46 100%)', position:'relative', overflow:'hidden', paddingTop:90 }}>

        {/* bg decorations */}
        <div style={{ position:'absolute', inset:0, pointerEvents:'none' }}>
          <div style={{ position:'absolute', top:'8%', right:'4%', width:360, height:360, borderRadius:'50%', background:'radial-gradient(circle,rgba(201,168,76,0.13) 0%,transparent 70%)' }}/>
          <div style={{ position:'absolute', bottom:'5%', left:'-6%', width:480, height:480, borderRadius:'50%', background:'radial-gradient(circle,rgba(255,255,255,0.04) 0%,transparent 70%)'}}/>
          {/* Urdu watermark */}
          <div style={{ position:'absolute', top:'25%', right:'7%', fontFamily:'var(--font-urdu)', fontSize:'9rem', color:'rgba(255,255,255,0.035)', lineHeight:1, userSelect:'none', animation:'float 10s ease-in-out infinite' }}>امن</div>
          {/* Spinning rings */}
          {[220,340,460].map((sz,i)=>(
            <div key={i} style={{ position:'absolute', right:'-8%', top:'50%', transform:'translateY(-50%)', width:sz, height:sz, borderRadius:'50%', border:`1px solid rgba(201,168,76,${0.11-i*0.03})`, animation:`spin-slow${i===1?'-rev':''} ${22+i*6}s linear infinite` }}/>
          ))}
        </div>

        <div className="container" style={{ position:'relative', zIndex:2, padding:'64px 1.5rem' }}>
          <div style={{ display:'grid', gridTemplateColumns:'1fr auto', gap:48, alignItems:'center' }}>

            {/* text col */}
            <div style={{ maxWidth:700 }}>
              {/* govt badge */}
              <div style={{ display:'inline-flex', alignItems:'center', gap:10, marginBottom:28, background:'rgba(201,168,76,0.13)', border:'1px solid rgba(201,168,76,0.35)', padding:'8px 18px', borderRadius:100, ...tx(0.1, heroVis) }}>
                <span style={{ fontSize:'0.7rem', fontWeight:700, letterSpacing:'0.1em', color:'var(--gold-light)', textTransform:'uppercase' }}>🇵🇰 Government of Pakistan</span>
                <span style={{ width:4, height:4, borderRadius:'50%', background:'var(--gold-main)' }}/>
                <span style={{ fontSize:'0.7rem', color:'rgba(255,255,255,0.55)' }}>Reg. 2847/NGO/2019</span>
              </div>

              <h1 style={{ fontFamily:'var(--font-display)', fontWeight:900, fontSize:'clamp(2.2rem,5.5vw,4rem)', color:'white', lineHeight:1.1, marginBottom:10, ...tx(0.25, heroVis) }}>
                Unity <span style={{ color:'var(--gold-light)' }}>Peace</span>,<br/>
                <span style={{ background:'linear-gradient(90deg,#e8c96d,#ffffff)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent' }}>Awareness Organization</span>
              </h1>

              <p style={{ fontFamily:'var(--font-urdu)', direction:'rtl', textAlign:'right', color:'rgba(255,255,255,0.48)', fontSize:'1.05rem', lineHeight:2.4, marginBottom:18, ...tx(0.38, heroVis) }}>
                امن، اتحاد اور بھائی چارے کے ذریعے ایک خوشحال پاکستان
              </p>

              <p style={{ color:'rgba(255,255,255,0.7)', fontSize:'1.05rem', lineHeight:1.8, maxWidth:560, marginBottom:40, ...tx(0.48, heroVis) }}>
                A Government of Pakistan initiative dedicated to fostering unity, social harmony, youth development, and peaceful coexistence across all provinces and communities.
              </p>

              <div style={{ display:'flex', gap:14, flexWrap:'wrap', ...tx(0.6, heroVis) }}>
                {/* <Link to="/register" style={{ display:'inline-flex', alignItems:'center', gap:10, background:'linear-gradient(135deg,#c9a84c,#e8c96d)', color:'#0d4f2e', padding:'14px 30px', borderRadius:12, fontWeight:800, fontSize:'0.95rem', boxShadow:'0 4px 24px rgba(201,168,76,0.42)', transition:'var(--transition)' }}
                  onMouseEnter={e=>{e.currentTarget.style.transform='translateY(-2px)'; e.currentTarget.style.boxShadow='0 8px 32px rgba(201,168,76,0.52)';}}
                  onMouseLeave={e=>{e.currentTarget.style.transform=''; e.currentTarget.style.boxShadow='0 4px 24px rgba(201,168,76,0.42)';}}>
                  Join Our Mission <ArrowRight size={16}/>
                </Link> */}
                <Link to="/about" style={{ display:'inline-flex', alignItems:'center', gap:10, background:'rgba(255,255,255,0.1)', color:'white', padding:'14px 28px', borderRadius:12, fontWeight:700, border:'1px solid rgba(255,255,255,0.22)', backdropFilter:'blur(10px)', transition:'var(--transition)' }}
                  onMouseEnter={e=>{e.currentTarget.style.background='rgba(255,255,255,0.18)';}}
                  onMouseLeave={e=>{e.currentTarget.style.background='rgba(255,255,255,0.1)';}}>
                  Learn More
                </Link>
              </div>
            </div>

            {/* emblem */}
            <div style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:16, ...tx(0.7, heroVis) }} className="hero-emblem">
              <div style={{ width:190, height:190, borderRadius:'50%',color:"white", background:'rgba(255,255,255,0.06)', border:'2px solid rgba(201,168,76,0.32)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'5.5rem', animation:'float 6s ease-in-out infinite', boxShadow:'0 0 60px rgba(201,168,76,0.14), inset 0 0 40px rgba(255,255,255,0.02)' }}>☪</div>
              <div style={{ textAlign:'center' }}>
                <div style={{ fontFamily:'var(--font-urdu)', color:'var(--gold-light)', fontSize:'1.5rem', lineHeight:2 }}>یو پی اے او</div>
                <div style={{ color:'rgba(255,255,255,0.4)', fontSize:'0.68rem', letterSpacing:'0.12em', textTransform:'uppercase' }}>Est. 2019</div>
              </div>
            </div>
          </div>
        </div>

        {/* wave */}
        <div style={{ position:'absolute', bottom:-1, left:0, right:0 }}>
          <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ display:'block', width:'100%' }}>
            <path d="M0,40 C240,80 480,0 720,40 C960,80 1200,0 1440,40 L1440,80 L0,80 Z" fill="white"/>
          </svg>
        </div>
        <style>{`@media(max-width:768px){.hero-emblem{display:none!important;}}`}</style>
      </section>

      {/* ══ STATS ═════════════════════════════════════════════════════ */}
      <section style={{ background:'white', padding:'56px 0' }}>
        <div className="container">
          <div ref={statsRef} style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(200px,1fr))', gap:20 }}>
            {stats.map(({ icon:Icon, value, suffix, label, color, bg }, i) => (
              <div key={i} style={{ textAlign:'center', padding:'30px 20px', background:'var(--gray-100)', borderRadius:'var(--radius-lg)', border:'1px solid var(--gray-200)', opacity:statsVis?1:0, transform:statsVis?'none':'translateY(24px)', transition:`all 0.6s ease ${i*0.1}s` }}
                onMouseEnter={e=>{e.currentTarget.style.boxShadow='var(--shadow-md)'; e.currentTarget.style.transform='translateY(-4px)';}}
                onMouseLeave={e=>{e.currentTarget.style.boxShadow=''; e.currentTarget.style.transform=statsVis?'none':'translateY(24px)';}}>
                <div style={{ width:54, height:54, borderRadius:16, background:bg, display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 14px' }}>
                  <Icon size={24} style={{ color }}/>
                </div>
                <div style={{ fontFamily:'var(--font-display)', fontSize:'2.4rem', fontWeight:900, color, lineHeight:1 }}>
                  <Counter end={value} suffix={suffix}/>
                </div>
                <div style={{ color:'var(--gray-500)', fontWeight:600, marginTop:8, fontSize:'0.88rem' }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ MARQUEE trust bar ═════════════════════════════════════════ */}
      <div style={{ background:'var(--green-pale)', borderTop:'1px solid var(--green-light)', borderBottom:'1px solid var(--green-light)', padding:'14px 0' }}>
        <div className="marquee-wrap">
          <div className="marquee-track">
            {partners.map((p, i) => (
              <div key={i} style={{ display:'inline-flex', alignItems:'center', gap:10, padding:'0 28px', whiteSpace:'nowrap', color:'var(--gray-500)', fontSize:'0.8rem', fontWeight:700 }}>
                <span style={{ width:5, height:5, borderRadius:'50%', background:'var(--gold-main)', flexShrink:0 }}/>
                {p}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ══ MISSION & VISION ══════════════════════════════════════════ */}
      <section className="section-pad" style={{ background:'var(--green-pale)' }}>
        <div className="container">
          <SectionHead badge="Our Purpose" title="Mission, Vision & Values" subtitle="Guided by the founding principles of unity, faith, and discipline — we work every day to build a harmonious and progressive Pakistan."/>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(290px,1fr))', gap:20 }}>
            {[
              { icon:'🎯', title:'Our Mission', color:'var(--green-main)', bg:'var(--green-light)', border:'rgba(26,122,70,0.15)', text:'To promote peace, social harmony, and sustainable development across Pakistan through awareness campaigns, education, and community empowerment in partnership with government and civil society.' },
              { icon:'🔭', title:'Our Vision',  color:'var(--gold-dark)',  bg:'var(--gold-pale)',   border:'rgba(201,168,76,0.2)', text:'A peaceful, educated, and empowered Pakistan where every citizen lives with dignity, unity, and opportunity — regardless of ethnicity, religion, or socioeconomic background.' },
              { icon:'⭐', title:'Our Values',  color:'var(--green-main)', bg:'var(--green-light)', border:'rgba(26,122,70,0.15)', text:'Unity in diversity, transparency in governance, integrity in service, compassion for the vulnerable, and unwavering commitment to democratic principles and the rule of law.' },
            ].map(({ icon, title, color, bg, border, text }, i) => {
              const [r,v]=useScrollAnimation();
              return (
                <div key={i} ref={r} style={{ background:'white', borderRadius:'var(--radius-lg)', padding:'36px 30px', boxShadow:'var(--shadow-sm)', border:`1px solid ${border}`, opacity:v?1:0, transform:v?'none':'translateY(24px)', transition:`all 0.7s ease ${i*0.15}s` }}
                  onMouseEnter={e=>{e.currentTarget.style.transform='translateY(-5px)'; e.currentTarget.style.boxShadow='var(--shadow-md)';}}
                  onMouseLeave={e=>{e.currentTarget.style.transform=''; e.currentTarget.style.boxShadow='var(--shadow-sm)';}}>
                  <div style={{ width:62, height:62, borderRadius:18, background:bg, display:'flex', alignItems:'center', justifyContent:'center', fontSize:'2rem', marginBottom:20 }}>{icon}</div>
                  <h3 style={{ fontFamily:'var(--font-display)', fontWeight:700, fontSize:'1.25rem', color:'var(--gray-900)', marginBottom:12 }}>{title}</h3>
                  <div className="gold-divider" style={{ marginBottom:14 }}/>
                  <p style={{ color:'var(--gray-500)', lineHeight:1.8, fontSize:'0.9rem' }}>{text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>


      {/* our team */}
      <OurTeam/>

      {/* urdu qoutes  */}
      <section style={{ background:'linear-gradient(135deg,#0d4f2e,#1a7a46)', padding:'60px 0', textAlign:'center', position:'relative', overflow:'hidden' }}>
        <div style={{ position:'absolute', inset:0, backgroundImage:'radial-gradient(circle at 70% 50%,rgba(201,168,76,0.09) 0%,transparent 55%)' }}/>
        <div className="container" style={{ position:'relative' }}>
          <div style={{ fontFamily:'var(--font-urdu)', fontSize:'clamp(1.3rem,3vw,2rem)', color:'var(--gold-light)', lineHeight:2.6, marginBottom:12 }}>
            اتفاق میں برکت ہے — پاکستان ہمارا گھر ہے
          </div>
          <p style={{ color:'rgba(255,255,255,0.55)', fontStyle:'italic', fontSize:'1rem' }}>
            "Unity is a blessing — Pakistan is our home"
          </p>
          <div style={{ display:'flex', gap:8, justifyContent:'center', marginTop:24 }}>
            {['Peace','Unity','Harmony','Progress','Pakistan'].map(w=>(
              <span key={w} style={{ background:'rgba(255,255,255,0.08)', border:'1px solid rgba(255,255,255,0.12)', color:'rgba(255,255,255,0.6)', padding:'4px 14px', borderRadius:100, fontSize:'0.72rem', fontWeight:700 }}>{w}</span>
            ))}
          </div>
        </div>
      </section>
    {/* objective strip */}
      <section className="section-pad-sm" style={{ background:'white' }}>
        <div className="container">
          {(() => { const [r,v]=useScrollAnimation(); return (
            <div ref={r} style={{ opacity:v?1:0, transform:v?'none':'translateY(24px)', transition:'all 0.7s ease' }}>
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:40, alignItems:'center' }}>
                <div>
                  <span className="badge" style={{ marginBottom:14 }}>Our Commitments</span>
                  <h2 style={{ fontFamily:'var(--font-display)', fontWeight:700, fontSize:'2rem', color:'var(--gray-900)', marginBottom:14 }}>What We Stand For</h2>
                  <p style={{ color:'var(--gray-500)', lineHeight:1.8, marginBottom:24 }}>Six core commitments that guide every program, campaign, and partnership we undertake across Pakistan.</p>
                  <Link to="/about" style={{ display:'inline-flex', alignItems:'center', gap:8, background:'linear-gradient(135deg,#1a7a46,#0d4f2e)', color:'white', padding:'11px 24px', borderRadius:10, fontWeight:700, fontSize:'0.88rem' }}>
                    Our Full Mission <ArrowRight size={14}/>
                  </Link>
                </div>
                <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12 }}>
                  {['Interfaith Dialogue','Youth Empowerment','Peace Education','Women\'s Rights','Community Welfare','Environmental Care'].map((c,i)=>(
                    <div key={i} style={{ display:'flex', gap:10, alignItems:'center', padding:'12px 14px', background:i%2===0?'var(--green-pale)':'var(--gold-pale)', borderRadius:10 }}>
                      <CheckCircle size={16} style={{ color:i%2===0?'var(--green-main)':'var(--gold-dark)', flexShrink:0 }}/>
                      <span style={{ fontSize:'0.83rem', fontWeight:600, color:'var(--gray-700)' }}>{c}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );})()}
        </div>
      </section>

      {/* cta */}
      <section style={{ background:'linear-gradient(135deg,#0d4f2e 0%,#1a7a46 55%,#22a05a 100%)', padding:'80px 0', textAlign:'center', position:'relative', overflow:'hidden' }}>
        <div style={{ position:'absolute', inset:0 }}>
          {[280,440,600].map((sz,i)=>(
            <div key={i} style={{ position:'absolute', borderRadius:'50%', border:'1px solid rgba(255,255,255,0.05)', width:sz, height:sz, top:'50%', left:'50%', transform:'translate(-50%,-50%)' }}/>
          ))}
        </div>
        <div className="container" style={{ position:'relative' }}>
          <p style={{ fontFamily:'var(--font-urdu)', color:'rgba(255,255,255,0.45)', fontSize:'0.95rem', marginBottom:12 }}>ہمارے ساتھ شامل ہوں</p>
          <h2 style={{ fontFamily:'var(--font-display)', fontWeight:900, fontSize:'clamp(2rem,4vw,3rem)', color:'white', marginBottom:16 }}>
            Be the Change Pakistan Needs
          </h2>
          <p style={{ color:'rgba(255,255,255,0.7)', fontSize:'1.03rem', maxWidth:520, margin:'0 auto 36px', lineHeight:1.8 }}>
            Join thousands of volunteers and changemakers working to build a more peaceful, united, and prosperous Pakistan.
          </p>
          <div style={{ display:'flex', gap:14, justifyContent:'center', flexWrap:'wrap' }}>
            {/* <Link to="/register" style={{ display:'inline-flex', alignItems:'center', gap:8, background:'linear-gradient(135deg,#c9a84c,#e8c96d)', color:'#0d4f2e', padding:'14px 32px', borderRadius:12, fontWeight:800, fontSize:'0.95rem', boxShadow:'0 4px 24px rgba(201,168,76,0.42)', transition:'var(--transition)' }}
              onMouseEnter={e=>{e.currentTarget.style.transform='translateY(-2px)'; e.currentTarget.style.boxShadow='0 8px 32px rgba(201,168,76,0.52)';}}
              onMouseLeave={e=>{e.currentTarget.style.transform=''; e.currentTarget.style.boxShadow='0 4px 24px rgba(201,168,76,0.42)';}}>
              Volunteer Now <ArrowRight size={16}/>
            </Link> */}
            <Link to="/contact"style={{ display:'inline-flex', alignItems:'center', gap:8, background:'linear-gradient(135deg,#c9a84c,#e8c96d)', color:'#0d4f2e', padding:'14px 32px', borderRadius:12, fontWeight:800, fontSize:'0.95rem', boxShadow:'0 4px 24px rgba(201,168,76,0.42)', transition:'var(--transition)' }}
              onMouseEnter={e=>{e.currentTarget.style.transform='translateY(-2px)'; e.currentTarget.style.boxShadow='0 8px 32px rgba(201,168,76,0.52)';}}
              onMouseLeave={e=>{e.currentTarget.style.transform=''; e.currentTarget.style.boxShadow='0 4px 24px rgba(201,168,76,0.42)';}}>
              Contact Us
            </Link>
          </div>
        </div>
      </section>
      <div className='flex flex-col gap-10 ml-10'>
              {/* <OurTeam/> */}

            {/* <JoinUs/> */}
      </div>
    </div>
  );
}
