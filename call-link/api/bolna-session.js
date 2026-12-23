// Starts one web call. The Bolna key stays on the server and never reaches the browser.
const hits = new Map();
export function allowed(ip, now = Date.now()) {           // 40 calls per person per hour, so a shared link cannot drain the wallet
  const recent = (hits.get(ip) || []).filter(t => now - t < 3600e3);
  if (recent.length >= 40) { hits.set(ip, recent); return false; }
  recent.push(now); hits.set(ip, recent); return true;
}
export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ error: 'Use the button on the page.' });
  const { BOLNA_API_KEY: key, BOLNA_AGENT_ID: agent = '2e0b4744-5f2c-4999-8f12-2e3e9906b27a' } = process.env;
  if (!key || !agent) return res.status(503).json({ error: 'The agent is not connected yet.' });
  const ip = String(req.headers['x-forwarded-for'] || 'unknown').split(',')[0].trim();
  if (!allowed(ip)) return res.status(429).json({ error: 'Too many calls from here. Try again in an hour.' });
  try {
    const r = await fetch('https://api.bolna.ai/web-call/session', {
      method: 'POST', headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      // Bolna cannot transfer a browser call, so the agent is told which kind of call this is
      body: JSON.stringify({ agent_id: agent, user_data: { call_type: 'browser' } })
    });
    res.status(r.status).json(await r.json());
  } catch { res.status(502).json({ error: 'Bolna did not answer. Try again in a minute.' }); }
}
