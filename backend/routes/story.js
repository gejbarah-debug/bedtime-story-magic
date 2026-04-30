import { Router } from 'express';
import OpenAI from 'openai';

const router = Router();

function getClient() {
  return new OpenAI({
    baseURL: 'https://openrouter.ai/api/v1',
    apiKey: process.env.OPENROUTER_API_KEY || 'missing',
    defaultHeaders: {
      'HTTP-Referer': 'http://localhost:5173',
      'X-Title': 'Bedtime Story App',
    },
  });
}

function buildStoryPrompt({ childName, age, funny, nice, bad }) {
  return `Create a magical bedtime story for a child named ${childName} who is ${age} years old.
Weave these real events from their day into the story:
- Something funny that happened: ${funny}
- Something nice that happened: ${nice}
- Something difficult or bad that happened: ${bad}

The story must have exactly 6 scenes. ${childName} is the main character. The tone must be soothing, warm, and imaginative. The final scene must end with ${childName} peacefully falling asleep.

Return ONLY valid JSON in this exact shape (no markdown, no explanation):
{
  "scenes": [
    {
      "sceneNumber": 1,
      "imagePrompt": "Soft watercolor children's book illustration, warm dreamy lighting, no text...",
      "narrationText": "2-4 soothing sentences narrating this scene..."
    }
  ]
}

Rules for imagePrompt:
- Always begin with: "Soft watercolor children's book illustration,"
- Include warm, dreamy, magical lighting
- Reference ${childName} as a child character
- Never include any text, letters, or numbers in the image
- Keep it wholesome and kid-friendly

Rules for narrationText:
- 2-4 sentences per scene, soothing and gentle
- Third-person narration
- Last scene ends with ${childName} falling asleep`;
}

router.post('/', async (req, res) => {
  const { childName, age, funny, nice, bad } = req.body;

  if (!childName || !age || !funny || !nice || !bad) {
    return res.status(400).json({ error: 'All fields are required.' });
  }

  try {
    const response = await getClient().chat.completions.create({
      model: 'anthropic/claude-sonnet-4-5',
      messages: [
        {
          role: 'system',
          content: 'You are a JSON API that generates bedtime stories for children. Return only valid JSON, no markdown fences, no explanations.',
        },
        {
          role: 'user',
          content: buildStoryPrompt({ childName, age, funny, nice, bad }),
        },
      ],
      temperature: 0.8,
    });

    const raw = response.choices[0].message.content.trim();
    const parsed = JSON.parse(raw);
    res.json(parsed);
  } catch (err) {
    console.error('Story generation error:', err);
    res.status(500).json({ error: 'Failed to generate story.' });
  }
});

export default router;
