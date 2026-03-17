import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Users, Award, Target } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import OurTeam from '../components/home/OurTeam';

function AnimBox({ children, delay = 0, style = {} }) {
  const [ref, vis] = useScrollAnimation();
  return (
    <div ref={ref} style={{ opacity: vis ? 1 : 0, transform: vis ? 'none' : 'translateY(28px)', transition: `all 0.7s ease ${delay}s`, ...style }}>
      {children}
    </div>
  );
}

const objectives = [
  'Promote interfaith dialogue and mutual respect among all communities',
  'Empower youth through leadership training and civic education',
  'Conduct awareness campaigns on social harmony and peace',
  'Provide educational resources to underserved communities',
  'Facilitate women empowerment and gender equality programs',
  'Organize seminars, conferences, and community dialogues',
  'Support government peace initiatives and policy implementation',
  'Build grassroots networks for sustainable community development',
  'Foster environmental consciousness and green initiatives',
  'Collaborate with international peace organizations and UN agencies',
];

// Static video cards (always shown)
const staticVideos = [
  { id: 'v1', title: 'Prize Distribution Video', category: 'Youth Programs', type: 'video', src: '/video.mp4', color: 'linear-gradient(135deg, #e8c96d, #c9a84c)', date: '2024-11-15' },
  { id: 'v2', title: 'Prize Distribution Video 2', category: 'Youth Programs', type: 'video', src: '/video1.mp4', color: 'linear-gradient(135deg, #e8c96d, #c9a84c)', date: '2024-11-15' },
];

export default function About() {
  return (
    <div className="page-wrapper" style={{ paddingTop: '90px' }}>
      {/* Hero */}
      <section style={{ background: 'linear-gradient(160deg, #041f12, #0d4f2e, #1a7a46)', padding: '80px 0 120px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle at 80% 40%, rgba(201,168,76,0.1) 0%, transparent 60%)' }} />
        <div className="container" style={{ position: 'relative', textAlign: 'center' }}>
          <span className="badge" style={{ background: 'rgba(201,168,76,0.15)', color: 'var(--gold-light)', border: '1px solid rgba(201,168,76,0.3)', marginBottom: '20px' }}>Est. 2019</span>
          <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'clamp(2rem, 4vw, 3.5rem)', color: 'white', marginBottom: '16px' }}>About UPAO</h1>
          <p style={{ fontFamily: 'var(--font-urdu)', color: 'rgba(255,255,255,0.5)', fontSize: '1.1rem', lineHeight: 2.2, marginBottom: '16px' }}>اتحاد امن آگاہی تنظیم کے بارے میں</p>
          <p style={{ color: 'rgba(255,255,255,0.7)', maxWidth: '600px', margin: '0 auto', lineHeight: 1.8 }}>
            A Government of Pakistan initiative committed to building sustainable peace, promoting social cohesion, and developing empowered communities across the nation.
          </p>
        </div>
        <div style={{ position: 'absolute', bottom: -1, left: 0, right: 0 }}>
          <svg viewBox="0 0 1440 60" fill="none"><path d="M0,30 C360,60 720,0 1080,30 C1260,45 1380,20 1440,30 L1440,60 L0,60 Z" fill="white" /></svg>
        </div>
      </section>

      {/* About Content */}
    <section className="section-pad bg-white">
      <div className="container mx-auto">
        {/* Outer grid: 1 column on small screens, 2 columns on md+ */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

          {/* Left Content */}
          <AnimBox>
            <span className="badge" style={{ marginBottom: '16px' }}>Our Story</span>
            <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '2.2rem', color: 'var(--gray-900)', lineHeight: 1.2, marginBottom: '20px' }}>
              A Legacy of <span style={{ color: 'var(--green-main)' }}>Peace</span> &<br />National Unity
            </h2>
            <p style={{ color: 'var(--gray-500)', lineHeight: 1.85, marginBottom: '16px' }}>
              Founded in 2019 under the auspices of the Government of Pakistan, UPAO emerged as a response to the growing need for structured peace awareness and community harmony initiatives across the country.
            </p>
            <p style={{ color: 'var(--gray-500)', lineHeight: 1.85, marginBottom: '16px' }}>
              Operating across all four provinces and Azad Kashmir, we have built an extensive network of peace advocates, youth leaders, educators, and community workers united by a shared vision of a harmonious Pakistan.
            </p>
            <p style={{ fontFamily: 'var(--font-urdu)', direction: 'rtl', textAlign: 'right', color: 'var(--gray-500)', lineHeight: 2.2, fontSize: '0.9rem' }}>
              ہم پاکستان کے تمام صوبوں میں امن، اتحاد اور ترقی کے لیے کام کر رہے ہیں۔
            </p>
            <Link 
              to="/services" 
              style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginTop: '24px', background: 'linear-gradient(135deg, #1a7a46, #0d4f2e)', color: 'white', padding: '12px 24px', borderRadius: '10px', fontWeight: 700, fontSize: '0.9rem' }}
            >
              Our Programs <ArrowRight size={15} />
            </Link>
          </AnimBox>

          {/* Right Stats */}
    {/* Right CEO Image */}
    <AnimBox delay={0.2}>
      <div className="flex justify-end md:pl-12">

        <div className="relative">
          <img
            src="/CEOimg.jpeg"
            alt="CEO"
            className="w-[420px] h-[500px] object-cover rounded-2xl shadow-2xl"
          />

          {/* Optional badge */}
          {/* <div className="absolute bottom-4 left-4 bg-white px-4 py-2 rounded shadow-md">
            <p className="text-sm font-semibold text-gray-800">CEO</p>
            <p className="text-xs text-gray-500">UPAO Pakistan</p>
          </div> */}
        </div>

      </div>
    </AnimBox>

        </div>
      </div>
    </section>

      {/* Objectives */}
      <section className="section-pad" style={{ background: 'var(--green-pale)' }}>
        <div className="container">
          <AnimBox style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 48px' }}>
            <span className="badge" style={{ marginBottom: '16px' }}>What Drives Us</span>
            <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '2.2rem', color: 'var(--gray-900)', marginBottom: '12px' }}>Organization Objectives</h2>
            <p style={{ color: 'var(--gray-500)', fontSize: '1rem' }}>Our work is guided by clear, measurable objectives aligned with Pakistan's national peace and development agenda.</p>
          </AnimBox>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '16px' }}>
            {objectives.map((obj, i) => (
              <AnimBox key={i} delay={i * 0.05}>
                <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start', background: 'white', padding: '18px 20px', borderRadius: '12px', border: '1px solid var(--gray-200)', boxShadow: 'var(--shadow-sm)' }}>
                  <CheckCircle size={20} style={{ color: 'var(--green-main)', flexShrink: 0, marginTop: '2px' }} />
                  <span style={{ color: 'var(--gray-700)', fontSize: '0.9rem', lineHeight: 1.6 }}>{obj}</span>
                </div>
              </AnimBox>
            ))}
          </div>
        </div>
      </section>

     <OurTeam/>


      
      {/* Partners */}
      <section className="section-pad-sm" style={{ background: 'var(--gray-100)', textAlign: 'center' }}>
        <div className="container">
          <p style={{ color: 'var(--gray-500)', fontSize: '0.85rem', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '32px' }}>Affiliated & Partner Organizations</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', justifyContent: 'center', alignItems: 'center' }}>
            {['Ministry of Interior', 'NADRA', 'HEC Pakistan', 'UNDP Pakistan', 'British Council', 'USAID Pakistan'].map(p => (
              <div key={p} style={{ padding: '10px 20px', background: 'white', borderRadius: '8px', border: '1px solid var(--gray-200)', color: 'var(--gray-700)', fontWeight: 600, fontSize: '0.82rem', boxShadow: 'var(--shadow-sm)' }}>{p}</div>
            ))}
            
          </div>
        </div>
        
      </section>

<section className="py-12 bg-white mt-10 mb-10 ">
  <div className="container mx-auto px-4"> {/* Centered & responsive padding */}
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {staticVideos.map((item, i) => (
        <AnimBox key={item.id} delay={i * 0.06}>
          <div className="bg-white rounded shadow-md overflow-hidden cursor-pointer transition hover:shadow-lg p-5">
            <video
              src={item.src}
              className="w-full h-48 object-cover"
              controls
            />
            <div className="p-4">
              <span className="text-[0.65rem] font-bold text-green-600 uppercase">{item.category}</span>
              <h3 className="font-bold text-sm mt-1">{item.title}</h3>
              <p className="text-gray-500 text-xs mt-1">{item.date}</p>
            </div>
          </div>
        </AnimBox>
      ))}
    </div>
  </div>
</section>
    </div>
  );
}
