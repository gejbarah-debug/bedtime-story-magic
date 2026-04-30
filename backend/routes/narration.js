import { Router } from 'express';

const router = Router();

const VOICE_ID = process.env.ELEVENLABS_VOICE_ID || 'EXAVITQu4vr4xnSDxMaL';

async function textToSpeech(text) {
  const response = await fetch(
    `https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`,
    {
      method: 'POST',
      headers: {
        'xi-api-key': process.env.ELEVENLABS_API_KEY,
        'Content-Type': 'application/json',
        Accept: 'audio/mpeg',
      },
      body: JSON.stringify({
        text,
        model_id: 'eleven_multilingual_v2',
        voice_settings: {
          stability: 0.75,
          similarity_boost: 0.85,
        },
      }),
    }
  );

  if (!response.ok) {
    const msg = await response.text();
    throw new Error(`ElevenLabs error: ${response.status} ${msg}`);
  }

  const buffer = Buffer.from(await response.arrayBuffer());
  return buffer.toString('base64');
}

router.post('/', async (req, res) => {
  const { scenes } = req.body;

  if (!scenes || !Array.isArray(scenes)) {
    return res.status(400).json({ error: 'scenes array is required.' });
  }

  try {
    const enriched = [];
    for (const scene of scenes) {
      const audioBase64 = await textToSpeech(scene.narrationText);
      enriched.push({ ...scene, audioBase64 });
    }
    res.json({ scenes: enriched });
  } catch (err) {
    console.error('Narration error:', err);
    res.status(500).json({ error: 'Failed to generate narration.' });
  }
});

export default router;
