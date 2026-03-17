import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { MapPin } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

// Simple AnimBox wrapper
function AnimBox({ children, delay = 0, style = {} }) {
  const [ref, vis] = useScrollAnimation(0.05);
  return (
    <div
      ref={ref}
      style={{
        opacity: vis ? 1 : 0,
        transform: vis ? 'none' : 'translateY(20px)',
        transition: `all 0.5s ease ${delay}s`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

const inputStyle = { width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ccc', fontSize: '0.95rem' };
const saveButtonStyle = { padding: '8px 16px', borderRadius: '6px', background: '#fbbf24', color: 'white', fontWeight: 600 };
const deleteButtonStyle = { padding: '8px 16px', borderRadius: '6px', background: '#ef4444', color: 'white', fontWeight: 600 };

export default function ImageManager() {
  const { user, token, loading } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ title: '', date: '', image: null });
  const [images, setImages] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [deleteImage, setDeleteImage] = useState(null); // For modal

  // ---------------- Fetch Images ----------------
  const fetchImages = async () => {
    if (!token) return; // prevent 401 if token not loaded
    try {
      const res = await fetch('https://localhost:7077/api/Admin/images', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error('Failed to fetch images');
      const data = await res.json();
      setImages(data);
    } catch (err) {
      console.error(err);
    }
  };

  // Wait for auth loading before fetching
  useEffect(() => {
    if (!loading) fetchImages();
  }, [loading, token]);

  // ---------------- Form Handling ----------------
  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setForm({ ...form, [name]: name === 'image' ? files[0] : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!token) return;

    const formData = new FormData();
    formData.append('title', form.title);
    formData.append('date', form.date);
    if (form.image) formData.append('image', form.image);

    try {
      let res;
      if (editingId) {
        res = await fetch(`https://localhost:7077/api/Admin/images/${editingId}`, {
          method: 'PUT',
          headers: { Authorization: `Bearer ${token}` },
          body: formData,
        });
      } else {
        res = await fetch('https://localhost:7077/api/Admin/images', {
          method: 'POST',
          headers: { Authorization: `Bearer ${token}` },
          body: formData,
        });
      }

      if (!res.ok) throw new Error('Failed to save image');
      setForm({ title: '', date: '', image: null });
      setEditingId(null);
      fetchImages();
    } catch (err) {
      alert(err.message);
    }
  };

  // ---------------- Edit ----------------
  const handleEdit = (img) => {
    setForm({ title: img.title, date: img.date, image: null });
    setEditingId(img.id);
  };

  // ---------------- Delete with Modal ----------------
  const confirmDelete = async () => {
    if (!deleteImage || !token) return;
    try {
      const res = await fetch(`https://localhost:7077/api/Admin/images/${deleteImage.id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error('Failed to delete image');
      setDeleteImage(null);
      fetchImages();
    } catch (err) {
      alert(err.message);
    }
  };

  if (loading) return <div>Loading...</div>; // Wait until token/user loaded

  return (
    <div className="page-wrapper" style={{ paddingTop: '100px', background: '#f3f4f6', minHeight: '100vh' }}>
      <div className="container mx-auto px-6 py-10">
        {/* Hero Section */}
        <AnimBox>
          <div style={{ background: 'linear-gradient(135deg, #0d4f2e, #1a7a46)', borderRadius: 'var(--radius-xl)', padding: '32px 40px', marginBottom: '28px' }}>
            <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'clamp(1.5rem, 3vw, 2.2rem)', color: 'white', marginBottom: '8px' }}>
              Welcome, {user?.name?.split(' ')[0]}! 👋
            </h1>
            {user?.city && user?.province && (
              <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <MapPin size={12} /> {user?.city}, {user?.province}
              </p>
            )}
          </div>
        </AnimBox>

        {/* Image Upload Form */}
        <div className="bg-white shadow mb-8" style={{ padding: '24px', borderRadius: '8px' }}>
          <h2 className="text-xl font-semibold text-gray-800 mb-4">{editingId ? 'Edit Image' : 'Upload Image'}</h2>
          <form onSubmit={handleSubmit} className="grid md:grid-cols-4 gap-4 items-end grid-cols-1">
            <input type="text" name="title" value={form.title} onChange={handleChange} placeholder="Title" style={inputStyle} required />
            <input type="date" name="date" value={form.date} onChange={handleChange} style={inputStyle} required />
            <input type="file" name="image" onChange={handleChange} style={inputStyle} />
            <button type="submit" style={saveButtonStyle}>{editingId ? 'Update' : 'Add'}</button>
          </form>
        </div>

        {/* Images Table */}
        <AnimBox delay={0.5}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead style={{ background: '#16a34a', color: 'white' }}>
              <tr>
                <th style={{ padding: '12px' }}>#</th>
                <th style={{ padding: '12px' }}>Title</th>
                <th style={{ padding: '12px' }}>Date</th>
                <th style={{ padding: '12px' }}>Image</th>
                <th style={{ padding: '12px' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {images.map((img, i) => (
                <tr key={img.id}>
                  <td style={{ padding: '12px' }}>{i + 1}</td>
                  <td style={{ padding: '12px' }}>{img.title}</td>
                  <td style={{ padding: '12px' }}>{new Date(img.date).toLocaleDateString()}</td>
                  <td style={{ padding: '12px' }}>
                    {img.imageUrl ? <img src={`https://localhost:7077${img.imageUrl}`} alt={img.title} style={{ width: '80px', borderRadius: '4px' }} /> : 'No Image'}
                  </td>
                  <td style={{ padding: '12px', display: 'flex', gap: '8px' }}>
                    <button onClick={() => handleEdit(img)} style={saveButtonStyle}>Edit</button>
                    <button onClick={() => setDeleteImage(img)} style={deleteButtonStyle}>Delete</button>
                  </td>
                </tr>
              ))}
              {images.length === 0 && (
                <tr>
                  <td colSpan="5" style={{ padding: '12px', textAlign: 'center', color: '#6b7280' }}>
                    No images uploaded yet
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </AnimBox>

        {/* Delete Modal */}
        {deleteImage && (
          <div
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              background: 'rgba(0,0,0,0.5)',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <div style={{ background: 'white', padding: '24px', borderRadius: '8px', width: '400px' }}>
              <h3 className="text-lg font-semibold mb-4">Delete Image</h3>
              <p>Are you sure you want to delete <strong>{deleteImage.title}</strong>? This action cannot be undone.</p>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '16px' }}>
                <button style={{ ...saveButtonStyle, background: '#ccc', color: '#333' }} onClick={() => setDeleteImage(null)}>Cancel</button>
                <button style={deleteButtonStyle} onClick={confirmDelete}>Delete</button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}