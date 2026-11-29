import { MongoClient, ObjectId } from 'mongodb';
const uri = process.env.MONGODB_URI || process.env.VITE_MONGODB_URI;
let cachedClient = null;

async function getClient() {
  if (!uri) throw new Error('MONGODB_URI Vercel me nahi lagi');
  if (cachedClient) return cachedClient;
  const client = new MongoClient(uri);
  await client.connect();
  cachedClient = client;
  return client;
}

export default async function handler(req, res) {
  try {
    const client = await getClient();
    const db = client.db('manist');
    const col = db.collection('products');

    if (req.method === 'GET') {
      const products = await col.find({}).sort({ _id: -1 }).toArray();
      return res.status(200).json(products);
    }

    if (req.method === 'POST') {
      const data = req.body;
      data.createdAt = new Date();
      const result = await col.insertOne(data);
      return res.status(201).json({ _id: result.insertedId, ...data });
    }

    if (req.method === 'DELETE') {
      const { id } = req.query;
      await col.deleteOne({ _id: new ObjectId(id) });
      return res.status(200).json({ ok: true });
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: err.message });
  }
}