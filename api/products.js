import { ObjectId } from 'mongodb';
import { MongoClient } from 'mongodb';

let cachedClient = null;

async function connectDB() {
  if (cachedClient) return cachedClient.db('manist');
  const client = new MongoClient(process.env.MONGODB_URI);
  await client.connect();
  cachedClient = client;
  return client.db('manist');
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();

  const db = await connectDB();
  const col = db.collection('products');

  if (req.method === 'GET') {
    const products = await col.find({}).toArray();
    return res.status(200).json(products);
  }

  if (req.method === 'POST') {
    const result = await col.insertOne(req.body);
    return res.status(200).json({ _id: result.insertedId, ...req.body });
  }

  if (req.method === 'PUT') {
    const { id } = req.query;
    await col.updateOne({ _id: new ObjectId(id) }, { $set: req.body });
    return res.status(200).json({ success: true });
  }

  if (req.method === 'DELETE') {
    const { id } = req.query;
    await col.deleteOne({ _id: new ObjectId(id) });
    return res.status(200).json({ success: true });
  }
}