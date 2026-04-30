import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import InputForm from './components/InputForm.jsx';
import LoadingScreen from './components/LoadingScreen.jsx';
import Slideshow from './components/Slideshow.jsx';
import EndScreen from './components/EndScreen.jsx';
import StarField from './components/StarField.jsx';
import { useStoryGenerator } from './hooks/useStoryGenerator.js';

export default function App() {
  const [phase, setPhase] = useState('input'); // input | loading | slideshow | end
  const [scenes, setScenes] = useState([]);
  const { generate, loadingStep, error } = useStoryGenerator();

  function handleSubmit(formData) {
    generate(formData, {
      onScenes: setScenes,
      onPhase: setPhase,
    });
  }

  return (
    <div className="relative min-h-screen">
      {/* Stars always visible in background except during slideshow */}
      {phase !== 'slideshow' && <StarField />}

      <AnimatePresence mode="wait">
        {phase === 'input' && (
          <InputForm key="input" onSubmit={handleSubmit} error={error} />
        )}
        {phase === 'loading' && (
          <LoadingScreen key="loading" step={loadingStep} />
        )}
        {phase === 'slideshow' && scenes.length > 0 && (
          <Slideshow
            key="slideshow"
            scenes={scenes}
            onEnd={() => setPhase('end')}
          />
        )}
        {phase === 'end' && (
          <EndScreen key="end" onRestart={() => setPhase('input')} />
        )}
      </AnimatePresence>
    </div>
  );
}
