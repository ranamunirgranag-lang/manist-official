import React, { useState } from 'react';

function Admin() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [password, setPassword] = useState('');
  const [form, setForm] = useState({ name: '', tagline: '', price: '', image: '', category: 'Candles', description: '' });
  const [msg, setMsg] = useState('');

  const ADMIN_PASSWORD = 'ammara07@';

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setForm({ ...form, image: reader.result });
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setMsg('Save ho gaya! Abhi preview me hai, database jorne ke baad website pe ayega ✅');
    console.log(form);
  };

  const inputStyle = { padding: '12px', border: '1px solid #e5d5c0', borderRadius: '10px', outline: 'none', width: '100%', boxSizing: 'border-box', background: '#fffaf5', fontSize: '14px' };
  const labelStyle = { fontSize: '12px', fontWeight: 'bold', letterSpacing: '1px', color: '#6b4a2f' };

  // --- 1. LOGIN PAGE ---
  if (!loggedIn) {
    return (
      <div style={{ minHeight: '100vh', background: '#2b1a12', display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '20px', fontFamily: 'serif' }}>
        <div style={{ width: '100%', maxWidth: '400px', background: '#fffaf5', padding: '35px', borderRadius: '20px', textAlign: 'center', boxShadow: '0 20px 50px rgba(0,0,0,0.4)' }}>
          <div style={{ fontSize: '40px' }}>🕯️</div>
          <h1 style={{ margin: '5px 0', letterSpacing: '4px', color: '#2b1a12' }}>MANIST</h1>
          <p style={{ color: '#a67c52', fontSize: '13px', letterSpacing: '1px' }}>HANDCRAFTED & PREMIUM WELLNESS</p>
          <p style={{ marginTop: '20px', color: '#555' }}>Welcome back, <b>Ammara</b> ✨</p>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Apna password dalo" style={{ ...inputStyle, marginTop: '10px', textAlign: 'center' }} />
          <button onClick={() => { if (password === ADMIN_PASSWORD) setLoggedIn(true); else alert('Ghalat password Ammara!'); }} style={{ width: '100%', padding: '13px', background: '#2b1a12', color: '#f5d9a8', border: 'none', borderRadius: '10px', marginTop: '15px', cursor: 'pointer', fontWeight: 'bold', letterSpacing: '1px' }}>LOGIN TO MANIST</button>
        </div>
      </div>
    );
  }

  // --- 2. ADMIN PAGE ---
  return (
    <div style={{ minHeight: '100vh', background: '#2b1a12', padding: '20px', fontFamily: 'sans-serif' }}>
      <div style={{ maxWidth: '950px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', color: 'white', marginBottom: '20px' }}>
          <h2 style={{ fontFamily: 'serif', fontSize: '28px', margin: '0' }}>Welcome Ammara ✨</h2>
          <p style={{ color: '#d4b896', fontSize: '13px' }}>Aaj kya naya add karna hai?</p>
          <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', marginTop: '15px' }}>
            <span style={{ background: '#f5d9a8', color: '#2b1a12', padding: '8px 18px', borderRadius: '20px', fontSize: '12px', fontWeight: 'bold' }}>🕯️ CANDLES</span>
            <span style={{ border: '1px solid #8a6a4a', color: 'white', padding: '8px 18px', borderRadius: '20px', fontSize: '12px' }}>OILS</span>
            <span style={{ border: '1px solid #8a6a4a', color: 'white', padding: '8px 18px', borderRadius: '20px', fontSize: '12px' }}>CREAMS</span>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
          {/* FORM */}
          <form onSubmit={handleSubmit} style={{ flex: 1, minWidth: '300px', background: 'white', padding: '22px', borderRadius: '18px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <span style={labelStyle}>PRODUCT NAME</span>
            <input name="name" value={form.name} onChange={handleChange} placeholder="Ruby Bloom Candle" required style={inputStyle} />
            
            <span style={labelStyle}>TAG LINE</span>
            <input name="tagline" value={form.tagline} onChange={handleChange} placeholder="A little glow of elegance" style={inputStyle} />

            <span style={labelStyle}>PRICE</span>
            <input name="price" type="number" value={form.price} onChange={handleChange} placeholder="499" required style={inputStyle} />

            <span style={labelStyle}>CATEGORY</span>
            <select name="category" value={form.category} onChange={handleChange} style={inputStyle}>
              <option>Candles</option>
              <option>Oils</option>
              <option>Creams</option>
            </select>

            <span style={labelStyle}>IMAGE - MOBILE SE UPLOAD KARO</span>
            <input type="file" accept="image/*" onChange={handleImage} style={{ padding: '10px', border: '1px dashed #d4b896', borderRadius: '10px', background: '#fffaf5' }} />

            <span style={labelStyle}>DESCRIPTION</span>
            <textarea name="description" value={form.description} onChange={handleChange} placeholder="Is candle ki khasiyat likho..." rows="3" style={{ ...inputStyle, resize: 'none' }} />

            <button style={{ padding: '14px', background: '#2b1a12', color: '#f5d9a8', border: 'none', borderRadius: '10px', fontWeight: 'bold', cursor: 'pointer', letterSpacing: '1px' }}>+ ADD PRODUCT</button>
            <p style={{ color: 'green', textAlign: 'center', fontSize: '13px' }}>{msg}</p>
          </form>

          {/* PREVIEW - JAISA WEBSITE PE DIKHEGA */}
          <div style={{ flex: 1, minWidth: '280px' }}>
            <p style={{ textAlign: 'center', color: '#d4b896', fontSize: '12px', letterSpacing: '1px' }}>LIVE PREVIEW</p>
            <div style={{ background: '#3a241a', borderRadius: '18px', overflow: 'hidden', color: 'white' }}>
              {form.image ? <img src={form.image} style={{ width: '100%', height: '300px', objectFit: 'cover' }} /> : <div style={{ height: '300px', background: '#4a2f22', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#a68a6a' }}>Image yahan ayegi</div>}
              <div style={{ padding: '20px' }}>
                <p style={{ color: '#f5d9a8', fontSize: '11px', letterSpacing: '2px', margin: 0 }}>{form.tagline?.toUpperCase() || 'A LITTLE GLOW OF ELEGANCE'}</p>
                <h3 style={{ fontFamily: 'serif', fontSize: '24px', margin: '8px 0' }}>{form.name || 'Product Name'}</h3>
                <p style={{ color: '#f5d9a8', fontWeight: 'bold' }}>Rs. {form.price || '0'} &nbsp; <span style={{ fontSize: '11px', background: '#f5d9a8', color: '#2b1a12', padding: '3px 8px', borderRadius: '10px' }}>{form.category}</span></p>
                <p style={{ fontSize: '13px', lineHeight: '1.6', color: '#e8d5c0' }}>{form.description || 'Description yahan ayegi...'}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Admin;