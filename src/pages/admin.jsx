import { useState, useEffect } from 'react';

export default function Admin() {
  const [form, setForm] = useState({ name: '', tagline: '', price: '', image: '', category: 'Candles', description: '' });
  const [products, setProducts] = useState([]);
  const [msg, setMsg] = useState('');

  const load = async () => {
    const res = await fetch('/api/products');
    if (res.ok) setProducts(await res.json());
  };
  useEffect(() => { load(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg('Saving... ruko zara...');
    const res = await fetch('/api/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    });
    const data = await res.json();
    if (res.ok) {
      setMsg('Ho gaya! Save ho gaya ✅');
      setForm({ name: '', tagline: '', price: '', image: '', category: 'Candles', description: '' });
      load();
    } else {
      setMsg('Error: ' + (data.error || 'phir try karo'));
    }
  };

  const del = async (id) => {
    if (!confirm('Pakka delete karna hai?')) return;
    await fetch(`/api/products?id=${id}`, { method: 'DELETE' });
    load();
  };

  const labelStyle = { display: 'block', marginBottom: '5px', fontWeight: 'bold', fontSize: '14px' };
  const inputStyle = { width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ccc', marginBottom: '12px', boxSizing: 'border-box' };

  return (
    <div style={{ maxWidth: '600px', margin: '30px auto', padding: '20px', background: '#fff', borderRadius: '12px' }}>
      <h2>Add Product</h2>
      <form onSubmit={handleSubmit}>
        <label style={labelStyle}>NAME</label>
        <input style={inputStyle} value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
        <label style={labelStyle}>TAG LINE</label>
        <input style={inputStyle} value={form.tagline} onChange={e => setForm({ ...form, tagline: e.target.value })} />
        <label style={labelStyle}>PRICE</label>
        <input style={inputStyle} value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} required />
        <label style={labelStyle}>CATEGORY</label>
        <select style={inputStyle} value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
          <option>Candles</option><option>Oils</option><option>Perfumes</option><option>Other</option>
        </select>
        <label style={labelStyle}>IMAGE - LINK</label>
        <input style={inputStyle} value={form.image} onChange={e => setForm({ ...form, image: e.target.value })} placeholder="image ka link" />
        <label style={labelStyle}>DESCRIPTION</label>
        <textarea style={inputStyle} value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
        <button style={{ width: '100%', padding: '12px', background: '#3b2314', color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer' }}>+ ADD PRODUCT</button>
      </form>
      <p style={{ textAlign: 'center', color: 'green' }}>{msg}</p>

      <h3 style={{ marginTop: '30px' }}>Mere Products ({products.length})</h3>
      {products.map(p => (
        <div key={p._id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: '1px solid #eee', padding: '10px', borderRadius: '8px', marginBottom: '8px' }}>
          <div><b>{p.name}</b> - Rs {p.price} <br /><small>{p.category}</small></div>
          <button onClick={() => del(p._id)} style={{ background: 'red', color: '#fff', border: 'none', padding: '6px 12px', borderRadius: '6px', cursor: 'pointer' }}>Delete</button>
        </div>
      ))}
    </div>
  );
}