// Narration is handled by the browser's Web Speech API — no server processing needed.
// This endpoint is kept as a stub for forward compatibility.
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const { scenes } = req.body;
  if (!scenes || !Array.isArray(scenes)) {
    return res.status(400).json({ error: 'scenes array is required.' });
  }
  res.json({ scenes });
}
