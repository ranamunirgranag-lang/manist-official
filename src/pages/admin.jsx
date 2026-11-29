import React, { useState } from 'react';

function Admin() {
  const [form, setForm] = useState({ name: '', price: '', image: '', category: '', description: '' });
  const [msg, setMsg] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg('Saving...');
    try {
      const res = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, price: Number(form.price) }),
      });
      if (res.ok) {
        setMsg('Ho gaya! Product save ho gaya ✅');
        setForm({ name: '', price: '', image: '', category: '', description: '' });
      } else {
        setMsg('Error aa gaya, dobara try karo');
      }
    } catch (err) {
      setMsg('Error aa gaya');
    }
  };

  const inputStyle = {
    width: '100%',
    padding: '13px 15px',
    border: '1px solid #e8d5d5',
    borderRadius: '10px',
    outline: 'none',
    fontSize: '14px',
    background: '#fffafb',
    boxSizing: 'border-box'
  };

  return (
    <div style={{ minHeight: '100vh', background: '#fdf2f2', display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '20px', fontFamily: 'sans-serif' }}>
      <div style={{ width: '100%', maxWidth: '480px', background: 'white', padding: '30px', borderRadius: '20px', boxShadow: '0 15px 40px rgba(0,0,0,0.08)' }}>
        <div style={{ textAlign: 'center', marginBottom: '20px' }}>
          <h2 style={{ margin: 0, fontSize: '28px', letterSpacing: '2px' }}>MANIST</h2>
          <p style={{ color: '#888', fontSize: '13px', margin: '5px 0 0' }}>Admin Panel - Add New Product</p>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '13px' }}>
          <input name="name" value={form.name} onChange={handleChange} placeholder="Product Name - jaise Pink Dress" required style={inputStyle} />
          <input name="price" type="number" value={form.price} onChange={handleChange} placeholder="Price - jaise 2500" required style={inputStyle} />
          <input name="image" value={form.image} onChange={handleChange} placeholder="Image Link" required style={inputStyle} />
          <input name="category" value={form.category} onChange={handleChange} placeholder="Category - jaise Dress, Bag" style={inputStyle} />
          <textarea name="description" value={form.description} onChange={handleChange} placeholder="Description likho..." rows="3" style={{ ...inputStyle, resize: 'none' }} />
          <button type="submit" style={{ padding: '14px', background: 'black', color: 'white', border: 'none', borderRadius: '10px', cursor: 'pointer', fontWeight: 'bold', letterSpacing: '1px' }}>+ ADD PRODUCT</button>
        </form>

        {msg && <p style={{ textAlign: 'center', marginTop: '15px', color: msg.includes('Ho gaya') ? 'green' : 'red', fontSize: '14px' }}>{msg}</p>}

        <p style={{ textAlign: 'center', marginTop: '15px', fontSize: '12px' }}>
          <a href="/" style={{ color: '#999', textDecoration: 'none' }}>← Back to Website</a>
        </p>
      </div>
    </div>
  );
}

export default Admin;