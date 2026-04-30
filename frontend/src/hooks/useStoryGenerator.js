import { useState } from 'react';
import { generateStory, generateImages } from '../api/storyApi.js';

export function useStoryGenerator() {
  const [loadingStep, setLoadingStep] = useState('');
  const [error, setError] = useState(null);

  async function generate(formData, { onScenes, onPhase }) {
    setError(null);
    try {
      onPhase('loading');

      setLoadingStep('Weaving your story...');
      const storyData = await generateStory(formData);

      setLoadingStep('Painting the scenes...');
      const imageData = await generateImages(storyData.scenes);

      // Narration is handled in the browser via Web Speech API — no extra step needed
      setLoadingStep('Almost ready...');
      await new Promise((r) => setTimeout(r, 800));

      onScenes(imageData.scenes);
      onPhase('slideshow');
    } catch (err) {
      console.error(err);
      setError(err.message || 'Something went wrong. Please try again.');
      onPhase('input');
    }
  }

  return { generate, loadingStep, error };
}
