import { Router } from 'express';

const router = Router();

router.post('/', async (req, res) => {
  const { scenes } = req.body;

  if (!scenes || !Array.isArray(scenes)) {
    return res.status(400).json({ error: 'scenes array is required.' });
  }

  // Pollinations.ai — free, no API key, generates images from text prompts
  const enriched = scenes.map((scene) => ({
    ...scene,
    imageUrl: `https://image.pollinations.ai/prompt/${encodeURIComponent(scene.imagePrompt)}?width=1792&height=1024&nologo=true&seed=${Math.floor(Math.random() * 999999)}`,
  }));

  res.json({ scenes: enriched });
});

export default router;
