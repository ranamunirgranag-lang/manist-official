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

  return (
    <div style={{ maxWidth: '500px', margin: '40px auto', padding: '20px', fontFamily: 'sans-serif' }}>
      <h2>Manist - Admin Panel</h2>
      <p>Yahan se naya product add karo</p>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <input name="name" value={form.name} onChange={handleChange} placeholder="Product Name" required style={{ padding: '10px' }} />
        <input name="price" type="number" value={form.price} onChange={handleChange} placeholder="Price - jaise 2500" required style={{ padding: '10px' }} />
        <input name="image" value={form.image} onChange={handleChange} placeholder="Image Link" required style={{ padding: '10px' }} />
        <input name="category" value={form.category} onChange={handleChange} placeholder="Category - jaise Dress, Bag" style={{ padding: '10px' }} />
        <textarea name="description" value={form.description} onChange={handleChange} placeholder="Description" style={{ padding: '10px' }} />
        <button type="submit" style={{ padding: '12px', background: 'black', color: 'white', border: 'none', cursor: 'pointer' }}>Add Product</button>
      </form>
      <p>{msg}</p>
    </div>
  );
}

export default Admin;