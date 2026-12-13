import { put, list } from '@vercel/blob';
import crypto from 'node:crypto';
const K = 'nnuuysyh-tree/config.json';
const secret = () => process.env.SESSION_SECRET || process.env.ADMIN_PASSWORD || '';
const sign = e => crypto.createHmac('sha256', secret()).update(String(e)).digest('hex');
const authed = req => {
  const [e, s] = (req.headers.authorization || '').replace('Bearer ', '').split('.');
  if (!e || !s || +e < Date.now() || !secret()) return false;
  const a = Buffer.from(sign(e)), b = Buffer.from(s);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
};
export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  const a = req.query.a || 'config';
  try {
    if (!process.env.BLOB_READ_WRITE_TOKEN || !process.env.ADMIN_PASSWORD)
      return res.status(503).json({ error: 'not_configured' });
    if (a === 'login' && req.method === 'POST') {
      const x = Buffer.from(String(req.body?.password || '')), y = Buffer.from(process.env.ADMIN_PASSWORD);
      if (x.length !== y.length || !crypto.timingSafeEqual(x, y)) {
        await new Promise(r => setTimeout(r, 700));
        return res.status(401).json({ error: 'Password salah' });
      }
      const e = Date.now() + 7 * 864e5;
      return res.json({ token: e + '.' + sign(e) });
    }
    if (a === 'config' && req.method === 'GET') {res.setHeader('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=300');
      const id = process.env.BLOB_READ_WRITE_TOKEN.split('_')[3].toLowerCase();
      const r0 = await fetch(`https://${id}.public.blob.vercel-storage.com/${K}?t=${Date.now()}`);
      if (r0.ok) return res.json(await r0.json());
      const { blobs } = await list({ prefix: K });
      const b = blobs.find(x => x.pathname === K);
      if (!b) return res.json({});
      return res.json(await (await fetch(b.url + '?t=' + Date.now())).json());
    }
    if (!authed(req)) return res.status(401).json({ error: 'Unauthorized' });
    if (a === 'config' && req.method === 'POST') {
      await put(K, JSON.stringify(req.body), { access: 'public', addRandomSuffix: false, allowOverwrite: true, contentType: 'application/json', cacheControlMaxAge: 60 });
      return res.json({ ok: 1 });
    }
    if (a === 'upload' && req.method === 'POST') {
      const m = /^data:(image\/[\w+.-]+);base64,(.+)$/.exec(req.body?.data || '');
      if (!m) return res.status(400).json({ error: 'Gambar tidak valid' });
      const r = await put('nnuuysyh-tree/img.' + m[1].split('/')[1].replace('+xml', ''), Buffer.from(m[2], 'base64'), { access: 'public', addRandomSuffix: true, contentType: m[1] });
      return res.json({ url: r.url });
    }
    res.status(405).json({ error: 'method' });
  } catch (e) { res.status(500).json({ error: String(e.message || e) }); }
}
