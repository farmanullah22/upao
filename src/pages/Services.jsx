import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { SectionHead } from './Home';
import { useStaggeredAnimation } from '../hooks/useScrollAnimation';
import { useState } from 'react';

function AnimBox({ children, delay = 0, style = {} }) {
  const [ref, vis] = useScrollAnimation();
  return (
    <div
      ref={ref}
      style={{
        opacity: vis ? 1 : 0,
        transform: vis ? 'none' : 'translateY(28px)',
        transition: `all 0.7s ease ${delay}s`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

import { useEffect } from "react";

function GalleryModal({ isOpen, images = [], onClose, title = "Gallery" }) {

 useEffect(() => {
  if (isOpen) {
    document.body.style.overflow = "hidden";
  } else {
    document.body.style.overflow = "auto";
  }

  return () => {
    document.body.style.overflow = "auto";
  };
}, [isOpen]);


  useEffect(() => {
  if (isOpen) {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }
}, [isOpen]);

  if (!isOpen || !images.length) return null;

  return (
<div className="fixed inset-0 z-[9999] bg-black/90 flex justify-center items-start px-4 pb-4"  style={{ paddingTop: '100px' }}>
      {/* Modal container with padding */}
<div className="w-full h-full max-w-[99vw] max-h-[95vh] bg-white rounded flex flex-col overflow-hidden shadow-xl p-6">
  
  {/* Header */}
  <div className="flex justify-between items-center pb-4 border-b border-gray-200">
    <h2 className="text-2xl font-bold">{title}</h2>
    <button
      onClick={onClose}
      className="text-3xl font-bold text-gray-800 hover:text-gray-600"
    >
      ✕
    </button>
  </div>

  {/* Images container */}
  <div className="flex-1 overflow-auto mt-4">
    <div
      className="grid gap-6"
      style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}
    >
      {images.map((src, idx) => (
        <div
          key={idx}
          className="w-full aspect-[4/3] overflow-hidden rounded-lg shadow-md"
        >
          <img
            src={src}
            alt={`Gallery ${idx + 1}`}
            className="w-full h-full object-cover transition-transform duration-300 hover:scale-105 cursor-pointer"
          />
        </div>
      ))}
    </div>
  </div>
</div>
    </div>
  );
}


const programs = [
  {
    image: '/6.jfif',
    gallery: ['/7.jfif', '/8.jfif', '/9.jfif',"/10.jfif"],
    title: 'Education Campaigns',
    urdu: 'امن مہمات',
    desc: 'Uniforms were distributed to three hundred school children at the Community Primary School, Sakhakot, Malakand...',
    green: true,
  },
  {
    image: '/1/1.jpeg',
    gallery: ['/1/3.jpeg', '/1/5.jpeg',"/1/6.jfif"],
    title: 'Youth Leadership',
    urdu: 'نوجوانوں کی قیادت',
    desc: "A special meeting was held with the officials of the trade wing of the organizationat the Faisalabad Clock Tower and notifications were given to them",
    green: false,
  },
  {
    image: '/2/1.jfif',
    gallery: ['/2/2.jfif', '/2/3.jfif',"/2/4.jfif","/2/5.jfif"],
    title: 'Education Programs',
    urdu: 'تعلیمی پروگرام',
    desc: 'The central officials of the organization had a special meeting with Major General (retd) Ziaullah Khan and Colonel (retd) Nadeem Sahib  Lahore and presented certificates.',
    green: true,
  },
  {
    
    image: '/3/1.jfif',
    gallery: ['/3/1.jfif'],
    title: 'Community Welfare',
    urdu: 'کمیونٹی بہبود',
    desc: 'DPO Mardan Masood Bangash awarded for excellent performance Awarded with',
    green: false,
  },
  {
   image: '/4/1.jfif',
    gallery: ['/4/1.jfif','/4/2.jfif','/4/3.jfif','/4/4.jfif','/4/5.jfif',],
    title: 'Seminars & Conferences',
    urdu: 'سیمینار و کانفرنس',
    desc: 'High-impact national and provincial gatherings for constructive dialogue among scholars and communities.',
    green: true,
  },
  {
   image: '/5/1.jfif',
    gallery: ['/5/1.jfif','/5/2.jfif'],
    title: 'Green Pakistan',
    urdu: 'سبز پاکستان',
    desc: 'آرگنائزیشن کے آسٹریلین ایمبیسیڈر منیب اورکزئ کا پشاور ایئرپورٹ پر پرتپاک استقبال',
    green: false,
  },
    {
   image: '/6/1.jfif',
    gallery: ['/6/1.jfif','/6/2.jfif','/6/3.jfif'],
    title: 'Seminars & Conferences',
    urdu: 'سیمینار و کانفرنس',
    desc: 'Chief Marshal Syed Asim Munirs cousin Syed Hasnain Shah joins the organization',
    green: true,
  },
    {
    
    image: '/7/1.jfif',
    gallery: ['/7/1.jfif',"/7/2.jfif","/7/3.jfif","/7/4.jfif","/7/5.jfif"],
    title: 'Community Welfare',
    urdu: 'کمیونٹی بہبود',
    desc: 'Central Chairman holds special meeting with DG Religious Affairs National and International Ghulam Qamar Sahib in Islamabad',
    green: false,
  },
    {
    image: '/8/1.jfif',
    gallery: ['/8/1.jfif',"/8/2.jfif","/8/3.jfif"],
    title: 'Community Welfare',
    urdu: 'کمیونٹی بہبود',
    desc: 'Congratulations to IG Prisons Rehan Gul Khattak on assuming his new position.',
    green: true,
  },
   {
    image: '/9/1.jfif',
    gallery: ['/9/1.jfif',"/9/2.jfif","/9/3.jfif","/9/4.jfif","/9/5.jfif","/9/6.jfif"],
    title: 'Community Welfare',
    urdu: 'کمیونٹی بہبود',
    desc: 'Interfaith Harmony Program on Christmas Eve at Merit Hotel Lahore and Programs at Various Churches',
    green: false,
  },
     {
    image: '/10/1.jfif',
    gallery: ['/10/1.jfif',"/10/2.jfif","/10/3.jfif","/10/4.jfif","/10/5.jfif","/10/6.jfif","/10/7.jfif","/10/8.jfif","/10/9.jfif","/10/10.jfif","/10/11.jfif"],
    title: 'Community Welfare',
    urdu: 'کمیونٹی بہبود',
    desc: 'Interfaith Harmony Program on Christmas Eve at Merit Hotel Lahore and Programs at Various Churches',
    green: false,
  },
];

const prizeWinners = [
  { name: 'Ali Khan', image: '/prize8.jpeg' },
  { name: 'Sara Ahmed', image: '/prize9.jpeg' },
  { name: 'Hassan Raza', image: '/prize6.jpeg' },
  { name: 'Ayesha Malik', image: '/prize1.jpeg' },
];

export default function Services() {
  const [cardsRef, visCards] = useStaggeredAnimation(programs.length);

  const [openGallery, setOpenGallery] = useState(false);
  const [galleryImages, setGalleryImages] = useState([]);

  return (
    <div className="page-wrapper" style={{ paddingTop: '90px' }}>

      <section style={{ background: 'linear-gradient(160deg, #041f12, #0d4f2e)', padding: '80px 0 120px', position: 'relative', overflow: 'hidden', textAlign: 'center' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle at 30% 60%, rgba(201,168,76,0.1) 0%, transparent 55%)' }} />
        <div className="container" style={{ position: 'relative' }}>
          <span className="badge" style={{ background: 'rgba(201,168,76,0.15)', color: 'var(--gold-light)', border: '1px solid rgba(201,168,76,0.3)', marginBottom: '20px' }}>
            6 Core Areas
          </span>

          <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'clamp(2rem, 4vw, 3.5rem)', color: 'white', marginBottom: '16px' }}>
            Our Programs & Services
          </h1>

          <p style={{ fontFamily: 'var(--font-urdu)', color: 'rgba(255,255,255,0.5)', fontSize: '1rem', marginBottom: '16px', direction: 'rtl' }}>
            ہمارے پروگرام اور خدمات
          </p>

          <p style={{ color: 'rgba(255,255,255,0.7)', maxWidth: '580px', margin: '0 auto', lineHeight: 1.8 }}>
            Comprehensive, evidence-based programs designed to create lasting impact across peace, education, youth development, and community welfare.
          </p>
        </div>
      </section>

      {/* CORE PROGRAMS */}

      <section className="section-pad" style={{ background: 'white' }}>
        <div className="container">

          <SectionHead
            badge="What We Do"
            title="Core Programs"
            subtitle="Comprehensive, evidence-based programs designed to build lasting peace and prosperity across Pakistan's diverse communities."
          />

          <div ref={cardsRef} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(310px,1fr))', gap: 20 }}>

            {programs.map(({ image, gallery, title, urdu, desc, green }, i) => (

              <div
                key={i}
                style={{
                  background: green ? 'var(--green-light)' : 'var(--gold-pale)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '30px 28px',
                  border: `1px solid ${green ? 'rgba(26,122,70,0.14)' : 'rgba(201,168,76,0.2)'}`,
                  opacity: visCards.includes(i) ? 1 : 0,
                  transform: visCards.includes(i) ? 'none' : 'translateY(28px)',
                  transition: 'all 0.6s ease',
                  cursor: 'default',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-6px)';
                  e.currentTarget.style.boxShadow = 'var(--shadow-md)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'none';
                  e.currentTarget.style.boxShadow = '';
                }}
              >

                {/* IMAGE ADDED */}

                <img
                  src={image}
                  alt={title}
                  style={{
                    width: '100%',
                    height: '170px',
                    objectFit: 'cover',
                    borderRadius: 'var(--radius-md)',
                    marginBottom: 16,
                    cursor: 'pointer',
                  }}
                  onClick={() => {
                    setGalleryImages(gallery);
                    setOpenGallery(true);
                  }}
                />

                {/* <div style={{ fontSize: '2.4rem', marginBottom: 14 }}>{icon}</div> */}

                <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.1rem', color: 'var(--gray-900)', marginBottom: 4 }}>
                  {title}
                </h3>

                <p
                  style={{
                    fontFamily: 'var(--font-urdu)',
                    color: green ? 'var(--green-dark)' : 'var(--gold-dark)',
                    fontSize: '0.82rem',
                    marginBottom: 12,
                    direction: 'rtl',
                    textAlign: 'right',
                    opacity: 0.7,
                  }}
                >
                  {urdu}
                </p>

                <p style={{ color: 'var(--gray-600)', fontSize: '0.88rem', lineHeight: 1.78 }}>
                  {desc}
                </p>

              </div>
            ))}

          </div>
        </div>
      </section>

      {/* MODAL */}

      <GalleryModal
        images={galleryImages}
        isOpen={openGallery}
        onClose={() => setOpenGallery(false)}
      />

      {/* PRIZE DISTRIBUTION */}

      <section style={{ background: 'white' }}>
        <div className="container">

          <SectionHead
            badge="Prize Distribution"
            title="Our Winners"
            subtitle="Celebrating the achievements of our outstanding participants."
          />

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))', gap: 20 }}>

            {prizeWinners.map(({ name, image }, i) => (
              <AnimBox key={i} delay={i * 0.1}>
                <div
                  style={{
                    textAlign: 'center',
                    borderRadius: 'var(--radius-lg)',
                    overflow: 'hidden',
                    padding: '12px',
                    background: 'var(--gray-50)',
                    transition: 'var(--transition)',
                  }}
                >
                  <img
                    src={image}
                    alt={name}
                    style={{
                      width: '100%',
                      height: '180px',
                      objectFit: 'cover',
                      borderRadius: 'var(--radius-md)',
                      marginBottom: '12px',
                    }}
                  />

                  <h4
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontWeight: 700,
                      fontSize: '1rem',
                      color: 'var(--gray-900)',
                    }}
                  >
                    {name}
                  </h4>
                </div>
              </AnimBox>
            ))}

          </div>
        </div>
      </section>

    </div>
  );
}