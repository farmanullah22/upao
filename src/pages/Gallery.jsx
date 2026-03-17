const initialItems = [
  { id: 1, title: 'National Peace Day Ceremony', category: 'Peace Campaigns', type: 'image', src: '/picture1.jpeg', color: 'linear-gradient(135deg, #0d4f2e, #1a7a46)', date: '2025-03-08' },
  { id: 2, title: 'Youth Leadership Summit 2025', category: 'Youth Programs', type: 'image', src: '/picture2.jpeg', color: 'linear-gradient(135deg, #c9a84c, #e8c96d)', date: '2025-02-23' },
  { id: 3, title: 'Community Welfare Drive', category: 'Community Events', type: 'image', src: '/picture3.jpeg', color: 'linear-gradient(135deg, #1a7a46, #22a05a)', date: '2025-02-10' },
  { id: 4, title: 'Scholarship Award Ceremony', category: 'Education', type: 'image', src: '/picture4.jpeg', color: 'linear-gradient(135deg, #9a7520, #c9a84c)', date: '2025-01-20' },
  { id: 5, title: 'Prize Distribution Video', category: 'Youth Programs', type: 'video', src: '/video.mp4', color: 'linear-gradient(135deg, #e8c96d, #c9a84c)', date: '2024-11-15' },
  { id: 5, title: 'Prize Distribution Video', category: 'Youth Programs', type: 'video', src: '/video1.mp4', color: 'linear-gradient(135deg, #e8c96d, #c9a84c)', date: '2024-11-15' },
  { id: 6, title: 'Civic Education Outreach', category: 'Youth Programs', type: 'image', src: '/prize1.jpeg', color: 'linear-gradient(135deg, #e8c96d, #c9a84c)', date: '2024-11-15' },
  { id: 7, title: 'Winner Sara Ahmed', category: 'Youth Programs', type: 'image', src: '/1.jfif', color: 'linear-gradient(135deg, #e8c96d, #c9a84c)', date: '2024-11-15' },
  { id: 6, title: 'Civic Education Outreach', category: 'Youth Programs', type: 'image', src: '/2.jfif', color: 'linear-gradient(135deg, #e8c96d, #c9a84c)', date: '2024-11-15' },
  { id: 7, title: 'Winner Sara Ahmed', category: 'Youth Programs', type: 'image', src: '/3.jfif', color: 'linear-gradient(135deg, #e8c96d, #c9a84c)', date: '2024-11-15' },
  { id: 6, title: 'Civic Education Outreach', category: 'Youth Programs', type: 'image', src: '/4.jfif', color: 'linear-gradient(135deg, #e8c96d, #c9a84c)', date: '2024-11-15' },
  { id: 7, title: 'Winner Sara Ahmed', category: 'Youth Programs', type: 'image', src: '/5.jfif', color: 'linear-gradient(135deg, #e8c96d, #c9a84c)', date: '2024-11-15' },
  { id: 6, title: 'Civic Education Outreach', category: 'Youth Programs', type: 'image', src: '/6.jfif', color: 'linear-gradient(135deg, #e8c96d, #c9a84c)', date: '2024-11-15' },
  { id: 7, title: 'Winner Sara Ahmed', category: 'Youth Programs', type: 'image', src: '/7.jfif', color: 'linear-gradient(135deg, #e8c96d, #c9a84c)', date: '2024-11-15' },
  { id: 7, title: 'Winner Sara Ahmed', category: 'Youth Programs', type: 'image', src: '/8.jfif', color: 'linear-gradient(135deg, #e8c96d, #c9a84c)', date: '2024-11-15' },
  { id: 6, title: 'Civic Education Outreach', category: 'Youth Programs', type: 'image', src: '/9.jfif', color: 'linear-gradient(135deg, #e8c96d, #c9a84c)', date: '2024-11-15' },
  { id: 7, title: 'Winner Sara Ahmed', category: 'Youth Programs', type: 'image', src: '/10.jfif', color: 'linear-gradient(135deg, #e8c96d, #c9a84c)', date: '2024-11-15' },
];
import { useState, useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const categories = ['All', 'Peace Campaigns', 'Youth Programs', 'Community Events', 'Education', 'Conferences'];

// Static video cards (always shown)
const staticVideos = [
  { id: 'v1', title: 'Prize Distribution Video', category: 'Youth Programs', type: 'video', src: '/video.mp4', color: 'linear-gradient(135deg, #e8c96d, #c9a84c)', date: '2024-11-15' },
  { id: 'v2', title: 'Prize Distribution Video 2', category: 'Youth Programs', type: 'video', src: '/video1.mp4', color: 'linear-gradient(135deg, #e8c96d, #c9a84c)', date: '2024-11-15' },
];

function AnimBox({ children, delay = 0, style = {} }) {
  const [ref, vis] = useScrollAnimation();
  return (
    <div
      ref={ref}
      style={{
        opacity: vis ? 1 : 0,
        transform: vis ? 'none' : 'translateY(24px)',
        transition: `all 0.6s ease ${delay}s`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

export default function Gallery() {
  const { user, token, loading } = useAuth();
  const [items, setItems] = useState([]); // dynamic images
  const [selected, setSelected] = useState('All');
  const [lightbox, setLightbox] = useState(null);

  // ---------------- Fetch images from backend ----------------
  const fetchImages = async () => {
    if (!token) return; // wait for token
    try {
      const res = await fetch('https://localhost:7077/api/Admin/images', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error('Failed to fetch images');
      const data = await res.json();

      const mapped = data.map(img => ({
        id: img.id,
        title: img.title,
        category: img.category || 'Peace Campaigns',
        type: 'image',
        src: `https://localhost:7077${img.imageUrl}`,
        color: 'linear-gradient(135deg, #1a7a46, #c9a84c)',
        date: img.date ? new Date(img.date).toISOString().split('T')[0] : '',
      }));

      setItems(mapped);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (!loading && token) fetchImages();
  }, [loading, token]);

  // Merge static videos and dynamic images for display
  const filtered = selected === 'All'
    ? [...staticVideos, ...items]
    : [...staticVideos.filter(v => selected === 'All' || v.category === selected), ...items.filter(i => i.category === selected)];

  return (
    <div className="page-wrapper" style={{ paddingTop: '90px' }}>
      {/* Hero */}
      <section style={{ background: 'linear-gradient(160deg, #041f12, #0d4f2e)', padding: '80px 0 120px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div className="container" style={{ position: 'relative' }}>
          <span className="badge" style={{ background: 'rgba(201,168,76,0.15)', color: 'var(--gold-light)', border: '1px solid rgba(201,168,76,0.3)', marginBottom: '20px' }}>Photo Gallery</span>
          <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'clamp(2rem, 4vw, 3.5rem)', color: 'white', marginBottom: '12px' }}>Our Gallery</h1>
          <p style={{ fontFamily: 'var(--font-urdu)', color: 'rgba(255,255,255,0.5)', marginBottom: '12px', direction: 'rtl' }}>تصویری جھلکیاں</p>
          <p style={{ color: 'rgba(255,255,255,0.7)', maxWidth: '520px', margin: '0 auto' }}>Glimpses of our programs, campaigns, and community impact across Pakistan.</p>
        </div>
      </section>

      <section className="section-pad" style={{ background: 'white' }}>
        <div className="container">
          {/* Category Buttons */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px', marginBottom: '32px' }}>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {categories.map(cat => (
                <button key={cat} onClick={() => setSelected(cat)} style={{
                  padding: '8px 16px', borderRadius: '100px', border: '1px solid',
                  borderColor: selected === cat ? 'var(--green-main)' : 'var(--gray-200)',
                  background: selected === cat ? 'var(--green-main)' : 'white',
                  color: selected === cat ? 'white' : 'var(--gray-600)',
                  fontWeight: 600, fontSize: '0.82rem', cursor: 'pointer', transition: 'var(--transition)',
                }}>{cat}</button>
              ))}
            </div>
          </div>

          {/* Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
            {filtered.map((item, i) => (
              <AnimBox key={item.id} delay={i * 0.06}>
                <div style={{
                  borderRadius: 'var(--radius-md)',
                  overflow: 'hidden',
                  boxShadow: 'var(--shadow-sm)',
                  cursor: 'pointer',
                  transition: 'var(--transition)'
                }}>
                  {item.type === 'image' ? (
                    <img
                      src={item.src}
                      alt={item.title}
                      style={{ width: '100%', height: 200, objectFit: 'cover' }}
                      onClick={() => setLightbox(item)}
                    />
                  ) : (
                    <video
                      src={item.src}
                      style={{ width: '100%', height: 200, objectFit: 'cover' }}
                      controls
                      onClick={() => setLightbox(item)}
                    />
                  )}
                  <div style={{ padding: '16px 20px' }}>
                    <span style={{ fontSize: '0.68rem', fontWeight: 700, color: 'var(--green-main)', textTransform: 'uppercase' }}>
                      {item.category}
                    </span>
                    <h3 style={{ fontWeight: 700, fontSize: '0.92rem', marginTop: '4px' }}>{item.title}</h3>
                    <p style={{ color: 'var(--gray-500)', fontSize: '0.78rem', marginTop: '6px' }}>{item.date}</p>
                  </div>
                </div>
              </AnimBox>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox && (
        <div onClick={() => setLightbox(null)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.9)', zIndex: 9999, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <div onClick={e => e.stopPropagation()} style={{ maxWidth: '800px', width: '100%', borderRadius: 'var(--radius-xl)', overflow: 'hidden', background: 'white' }}>
            {lightbox.type === 'image' ? (
              <img src={lightbox.src} alt={lightbox.title} style={{ width: '100%', maxHeight: 480, objectFit: 'cover' }} />
            ) : (
              <video src={lightbox.src} controls style={{ width: '100%', maxHeight: 480 }} />
            )}
            <div style={{ padding: '20px' }}>
              <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 700 }}>{lightbox.title}</h2>
              <span style={{ fontSize: '0.8rem', color: 'var(--gray-500)' }}>{lightbox.category} - {lightbox.date}</span>
              <button onClick={() => setLightbox(null)} style={{ marginTop: '16px', padding: '10px 20px', background: 'var(--green-main)', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 700 }}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}