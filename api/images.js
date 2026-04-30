export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { scenes } = req.body;
  if (!scenes || !Array.isArray(scenes)) {
    return res.status(400).json({ error: 'scenes array is required.' });
  }

  const enriched = scenes.map((scene) => ({
    ...scene,
    imageUrl: `https://image.pollinations.ai/prompt/${encodeURIComponent(scene.imagePrompt)}?width=1792&height=1024&nologo=true&seed=${Math.floor(Math.random() * 999999)}`,
  }));

  res.json({ scenes: enriched });
}
