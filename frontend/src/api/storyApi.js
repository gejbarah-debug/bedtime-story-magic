export async function generateStory(formData) {
  const res = await fetch('/api/story', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(formData),
  });
  if (!res.ok) throw new Error('Story generation failed');
  return res.json(); // { scenes: [...] }
}

export async function generateImages(scenes) {
  const res = await fetch('/api/images', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ scenes }),
  });
  if (!res.ok) throw new Error('Image generation failed');
  return res.json(); // { scenes: [...with imageUrl] }
}

export async function generateNarration(scenes) {
  const res = await fetch('/api/narration', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ scenes }),
  });
  if (!res.ok) throw new Error('Narration generation failed');
  return res.json(); // { scenes: [...with audioBase64] }
}
