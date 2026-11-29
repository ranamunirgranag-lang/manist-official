import { useState, useEffect } from 'react';

// Yahan se apna password badal sakti ho
const ADMIN_PASSWORD = "ammara123";

export default function Admin() {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [password, setPassword] = useState('');
  const [passError, setPassError] = useState('');

  const [form, setForm] = useState({ name: '', tagline: '', price: '', image: '', category: 'Candles', description: '' });
  const [products, setProducts] = useState([]);
  const [msg, setMsg] = useState('');

  const load = async () => {
    const res = await fetch('/api/products');
    if (res.ok) setProducts(await res.json());
  };
  useEffect(() => { if (isUnlocked) load(); }, [isUnlocked]);

  const checkPassword = (e) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setIsUnlocked(true);
      setPassError('');
    } else {
      setPassError('Wrong password, try again.');
    }
  };

   const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const maxSize = 1200; // photo ko 800px tak chhota kar denge
        let width = img.width;
        let height = img.height;
        if (width > maxSize) {
          height = (height * maxSize) / width;
          width = maxSize;
        }
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        // Quality 0.7 kar di, size 90% kam ho jayega
        setForm({ ...form, image: canvas.toDataURL('image/jpeg', 0.85) });
      };
      img.src = event.target.result;
    };
    reader.readAsDataURL(file);
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg('Saving... Please wait...');
    const res = await fetch('/api/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    });
    const data = await res.json();
    if (res.ok) {
      setMsg('Done! Product saved successfully ✅');
      setForm({ name: '', tagline: '', price: '', image: '', category: 'Candles', description: '' });
      load();
    } else {
      setMsg('Error: ' + (data.error || 'Please try again'));
    }
  };

  const del = async (id) => {
    if (!confirm('Are you sure you want to delete this?')) return;
    await fetch(`/api/products?id=${id}`, { method: 'DELETE' });
    load();
  };

  const labelStyle = { display: 'block', marginBottom: '4px', fontWeight: '600', fontSize: '11px', letterSpacing: '1.5px', color: '#a07d4a', textTransform: 'uppercase' };
  const inputStyle = { width: '100%', padding: '12px 2px', border: 'none', borderBottom: '1px solid #e8ddd0', marginBottom: '20px', boxSizing: 'border-box', fontSize: '15px', background: 'transparent', outline: 'none', color: '#3b2314', fontFamily: 'inherit' };

  // ---- PASSWORD SCREEN ----
  if (!isUnlocked) {
    return (
      <div style={{ maxWidth: '400px', margin: '80px auto', padding: '30px 20px', textAlign: 'center', fontFamily: 'Georgia, serif', background: '#fdf8f2', minHeight: '60vh' }}>
        <p style={{ fontSize: '11px', letterSpacing: '3px', color: '#c9a86a' }}>AMMARA &nbsp;•&nbsp; PRIVATE</p>
        <h2 style={{ fontSize: '28px', fontWeight: '400', fontStyle: 'italic', color: '#3b2314' }}>Admin Login</h2>
        <p style={{ color: '#9a8a7a', fontSize: '13px' }}>Please enter your password to continue</p>
        <form onSubmit={checkPassword}>
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Enter password" style={{ width: '100%', padding: '13px', borderRadius: '100px', border: '1px solid #e8ddd0', textAlign: 'center', fontSize: '15px', boxSizing: 'border-box', margin: '15px 0', outline: 'none' }} />
          <button type="submit" style={{ width: '100%', padding: '14px', background: '#3b2314', color: '#fff', border: 'none', borderRadius: '100px', cursor: 'pointer', fontSize: '14px' }}>Unlock Admin</button>
        </form>
        {passError && <p style={{ color: 'red', fontSize: '13px' }}>{passError}</p>}
      </div>
    );
  }

  // ---- ADMIN PAGE ----
  return (
    <div style={{ maxWidth: '620px', margin: '0 auto', padding: '35px 20px 60px', background: '#fdf8f2', minHeight: '100vh', fontFamily: 'Georgia, serif', color: '#3b2314' }}>
      
      <p style={{ textAlign: 'center', fontSize: '11px', letterSpacing: '3px', color: '#c9a86a', margin: '0 0 8px' }}>AMMARA &nbsp;•&nbsp; ADMIN</p>
      <h2 style={{ textAlign: 'center', fontSize: '32px', fontWeight: '400', margin: '0 0 5px', fontStyle: 'italic' }}>New Product</h2>
      <p style={{ textAlign: 'center', color: '#9a8a7a', fontSize: '13px', marginBottom: '35px' }}>Add something special to your collection</p>

      <form onSubmit={handleSubmit}>
        <label style={labelStyle}>Product Name</label>
        <input style={inputStyle} value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="e.g. Rose Candle" required />

        <label style={labelStyle}>Tag Line</label>
        <input style={inputStyle} value={form.tagline} onChange={e => setForm({ ...form, tagline: e.target.value })} placeholder="e.g. A fragrance that touches the heart" />

        <div style={{ display: 'flex', gap: '20px' }}>
          <div style={{ flex: 1 }}>
            <label style={labelStyle}>Price</label>
            <input style={inputStyle} value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} placeholder="1200" required />
          </div>
          <div style={{ flex: 1 }}>
            <label style={labelStyle}>Category</label>
            <select style={{ ...inputStyle, cursor: 'pointer' }} value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
              <option>Candles</option>
              <option>Oils</option>
              <option>Creams</option>
            </select>
          </div>
        </div>

        <label style={labelStyle}>Product Image</label>
        <label style={{ display: 'block', textAlign: 'center', padding: '22px', border: '1px dashed #c9a86a', borderRadius: '14px', marginBottom: '8px', cursor: 'pointer', color: '#a07d4a', fontSize: '14px', background: '#fff' }}>
          {form.image ? '✨ Image selected - tap to change' : '📷 Choose image from gallery'}
          <input type="file" accept="image/*" onChange={handleImage} style={{ display: 'none' }} />
        </label>
        {form.image && <img src={form.image} alt="preview" style={{ width: '100%', height: '220px', objectFit: 'cover', borderRadius: '14px', marginBottom: '20px' }} />}

        <label style={labelStyle}>Description</label>
        <textarea style={{ ...inputStyle, minHeight: '70px', resize: 'vertical' }} value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} placeholder="Write something lovely about this product..." />

        <button type="submit" style={{ width: '100%', padding: '15px', background: '#3b2314', color: '#fff', border: 'none', borderRadius: '100px', cursor: 'pointer', fontSize: '15px', letterSpacing: '1px', marginTop: '5px' }}>+ ADD PRODUCT</button>
      </form>
      {msg && <p style={{ textAlign: 'center', color: '#3b7a3b', fontStyle: 'italic', marginTop: '12px' }}>{msg}</p>}

      <h3 style={{ marginTop: '50px', fontSize: '20px', fontWeight: '400', fontStyle: 'italic', borderBottom: '1px solid #e8ddd0', paddingBottom: '10px' }}>My Collection <span style={{ fontSize: '13px', color: '#a07d4a' }}>({products.length})</span></h3>
      {products.map(p => (
        <div key={p._id} style={{ display: 'flex', gap: '12px', alignItems: 'center', padding: '14px 0', borderBottom: '1px solid #f0e8dd' }}>
          {p.image && <img src={p.image} alt="" style={{ width: '56px', height: '56px', objectFit: 'cover', borderRadius: '50%' }} />}
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: '600', fontSize: '15px' }}>{p.name}</div>
            <div style={{ fontSize: '12px', color: '#9a8a7a' }}>{p.category} • Rs. {p.price}</div>
          </div>
          <button type="button" onClick={() => del(p._id)} style={{ background: 'transparent', color: '#c0392b', border: '1px solid #f0c9c9', padding: '7px 14px', borderRadius: '100px', cursor: 'pointer', fontSize: '12px' }}>Delete</button>
        </div>
      ))}
    </div>
  );
}