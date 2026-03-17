import { Link, Navigate, useNavigate } from 'react-router-dom';
import { MapPin } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { useState, useEffect } from 'react';

// --- Modal Components ---
function Modal({ isOpen, title, children, onClose }) {
  if (!isOpen) return null;
  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 1000,
      display: 'flex', justifyContent: 'center', alignItems: 'center',
      background: 'rgba(0,0,0,0.5)'
    }}>
      <div style={{
        background: 'white', borderRadius: '12px', padding: '24px',
        width: '450px', maxWidth: '90%', boxShadow: '0 5px 20px rgba(0,0,0,0.3)'
      }}>
        <h3 style={{ marginBottom: '16px', fontSize: '1.3rem', fontWeight: 700 }}>{title}</h3>
        {children}
      </div>
    </div>
  );
}

// --- Edit User Modal ---
function EditUserModal({ isOpen, user, onSave, onClose, token }) {
  const [formData, setFormData] = useState(user || {});
  useEffect(() => setFormData(user || {}), [user]);

  const handleChange = (field, value) => setFormData({ ...formData, [field]: value });

 const handleSave = async () => {
  try {
    const res = await fetch(`https://localhost:7077/api/Admin/contacts/${formData.id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(formData)
    });

    if (!res.ok) throw new Error('Failed to update user');

    // Make sure API returns the updated object
    const updated = await res.json();

    // First update parent state
    onSave(updated);

    // Then close modal
    onClose();

  } catch (err) {
    alert(err.message);
  }
};

  return (
    <Modal isOpen={isOpen} title="Edit User" onClose={onClose}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <input placeholder="Full Name" value={formData.name || ''} onChange={e => handleChange('name', e.target.value)} style={inputStyle} />
        <input placeholder="Email" value={formData.email || ''} onChange={e => handleChange('email', e.target.value)} style={inputStyle} />
        <input placeholder="Phone" value={formData.phone || ''} onChange={e => handleChange('phone', e.target.value)} style={inputStyle} />
        <input placeholder="City" value={formData.city || ''} onChange={e => handleChange('city', e.target.value)} style={inputStyle} />
        <input placeholder="Province" value={formData.province || ''} onChange={e => handleChange('province', e.target.value)} style={inputStyle} />
        <input placeholder="Subject" value={formData.subject || ''} onChange={e => handleChange('subject', e.target.value)} style={inputStyle} />
        <textarea placeholder="Message" value={formData.message || ''} onChange={e => handleChange('message', e.target.value)} style={{ ...inputStyle, height: '80px' }} />
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '12px' }}>
          <button onClick={onClose} style={cancelButtonStyle}>Cancel</button>
          <button onClick={handleSave} style={saveButtonStyle}>Save</button>
        </div>
      </div>
    </Modal>
  );
}

// --- Delete User Modal ---
function DeleteUserModal({ isOpen, user, onConfirm, onClose, token }) {
  const handleDelete = async () => {
    try {
      const res = await fetch(`https://localhost:7077/api/Admin/contacts/${user.id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (!res.ok) throw new Error('Failed to delete user');
      onConfirm(user);
      onClose();
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <Modal isOpen={isOpen} title="Delete User" onClose={onClose}>
      <p>Are you sure you want to delete <strong>{user?.name}</strong>? This action cannot be undone.</p>
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '16px' }}>
        <button onClick={onClose} style={cancelButtonStyle}>Cancel</button>
        <button onClick={handleDelete} style={deleteButtonStyle}>Delete</button>
      </div>
    </Modal>
  );
}

// --- Styles ---
const inputStyle = { width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ccc', fontSize: '0.95rem' };
const saveButtonStyle = { padding: '8px 16px', borderRadius: '6px', background: '#fbbf24', color: 'white', fontWeight: 600 };
const cancelButtonStyle = { padding: '8px 16px', borderRadius: '6px', background: '#ccc', color: '#333', fontWeight: 600 };
const deleteButtonStyle = { padding: '8px 16px', borderRadius: '6px', background: '#ef4444', color: 'white', fontWeight: 600 };

// --- AnimBox ---
function AnimBox({ children, delay = 0, style = {} }) {
  const [ref, vis] = useScrollAnimation(0.05);
  return <div ref={ref} style={{ opacity: vis ? 1 : 0, transform: vis ? 'none' : 'translateY(20px)', transition: `all 0.5s ease ${delay}s`, ...style }}>{children}</div>;
}

// --- Dashboard Component ---
export default function Dashboard() {
  const { user, token } = useAuth(); // <-- use token from AuthContext
  const [users, setUsers] = useState([]);
  const [editUser, setEditUser] = useState(null);
  const [deleteUser, setDeleteUser] = useState(null);
  const [activeTab, setActiveTab] = useState('users');


  const navigate = useNavigate()

  if (!user) return <Navigate to="/login" replace />;

  // Fetch users dynamically with token
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await fetch('https://localhost:7077/api/Admin/contacts', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (!res.ok) throw new Error('Failed to fetch users');
        const data = await res.json();
        setUsers(data);
      } catch (err) {
        console.error(err);
        setUsers([]);
      }
    };
    fetchUsers();
  }, [token]);

  const handleSave = updatedUser => setUsers(users.map(u => u.id === updatedUser.id ? updatedUser : u));
  const handleDeleteConfirm = deletedUser => setUsers(users.filter(u => u.id !== deletedUser.id));

  return (
    <div className="page-wrapper" style={{ paddingTop: '90px', background: 'var(--gray-100)', minHeight: '100vh' }}>
      <div className="container" style={{ padding: '40px 1.5rem' }}>
        {/* Hero Section */}
        <AnimBox>
          <div style={{ background: 'linear-gradient(135deg, #0d4f2e, #1a7a46)', borderRadius: 'var(--radius-xl)', padding: '32px 40px', marginBottom: '28px', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'relative', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
              <div>
                <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'clamp(1.5rem, 3vw, 2.2rem)', color: 'white', marginBottom: '8px' }}>
                  Welcome, {user.name?.split(' ')[0]}! 👋
                </h1>
                {user.city && user.province && (
                  <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <MapPin size={12} /> {user.city}, {user.province}
                  </p>
                )}
              </div>
            </div>
          </div>
        </AnimBox>
           
           <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
          <button
            onClick={() => navigate("/dashboard")}
            style={{
              padding: '8px 16px',
              borderRadius: '6px',
              background: activeTab === 'users' ? '#16a34a' : '#ccc',
              color: 'white',
              fontWeight: 600
            }}
          >
            Users
          </button>

          <button
            onClick={() => navigate('/images')}
            style={{
              padding: '8px 16px',
              borderRadius: '6px',
              background: activeTab === 'images' ? '#16a34a' : '#ccc',
              color: 'white',
              fontWeight: 600
            }}
          >
            Images
          </button>
        </div>
        {/* Users Table */}
        <AnimBox delay={0.5}>
          <div style={{ background: 'white', borderRadius: 'var(--radius-lg)', padding: '24px', border: '1px solid var(--gray-200)', boxShadow: 'var(--shadow-sm)' }}>
            <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1rem', color: 'var(--gray-900)', marginBottom: '16px' }}>All Joined Users</h3>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '600px' }}>
                <thead>
                  <tr style={{ background: 'var(--green-main)', color: 'white' }}>
                    <th style={{ padding: '12px', textAlign: 'left' }}>#</th>
                    <th style={{ padding: '12px', textAlign: 'left' }}>Name</th>
                    <th style={{ padding: '12px', textAlign: 'left' }}>Email</th>
                    <th style={{ padding: '12px', textAlign: 'left' }}>Subject</th>
                    <th style={{ padding: '12px', textAlign: 'left' }}>Message</th>
                    <th style={{ padding: '12px', textAlign: 'left' }}>City</th>
                    <th style={{ padding: '12px', textAlign: 'left' }}>Province</th>
                    <th style={{ padding: '12px', textAlign: 'center' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((u, i) => (
                    <tr key={u.id} style={{ borderBottom: '1px solid var(--gray-200)' }}>
                      <td style={{ padding: '12px' }}>{i + 1}</td>
                      <td style={{ padding: '12px' }}>{u.name}</td>
                      <td style={{ padding: '12px' }}>{u.email}</td>
                      <td style={{ padding: '12px' }}>{u.subject}</td>
                      <td style={{ padding: '12px' }}>{u.message}</td>
                      <td style={{ padding: '12px' }}>{u.city}</td>
                      <td style={{ padding: '12px' }}>{u.province}</td>
                      <td style={{ padding: '12px', display: 'flex', justifyContent: 'center', gap: '8px' }}>
                        <button onClick={() => setEditUser(u)} style={{ background: '#fbbf24', color: 'white', padding: '6px 12px', borderRadius: '6px', fontWeight: 600 }}>Edit</button>
                        <button onClick={() => setDeleteUser(u)} style={{ background: '#ef4444', color: 'white', padding: '6px 12px', borderRadius: '6px', fontWeight: 600 }}>Delete</button>
                      </td>
                    </tr>
                  ))}
                  {users.length === 0 && (
                    <tr>
                      <td colSpan="8" style={{ padding: '12px', textAlign: 'center', color: 'var(--gray-500)' }}>No users joined yet</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </AnimBox>

        {/* Modals */}
        {editUser && <EditUserModal isOpen={!!editUser} user={editUser} token={token} onSave={handleSave} onClose={() => setEditUser(null)} />}
        {deleteUser && <DeleteUserModal isOpen={!!deleteUser} user={deleteUser} token={token} onConfirm={handleDeleteConfirm} onClose={() => setDeleteUser(null)} />}
      </div>
    </div>
  );
}



