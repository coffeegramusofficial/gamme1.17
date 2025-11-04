import { useEffect } from 'react';
import { useCardGame } from './lib/stores/useCardGame';
import { useAudio } from './lib/stores/useAudio';
import { useDeckBuilder } from './lib/stores/useDeckBuilder';
import { Menu } from './components/Menu';
import { GameUI } from './components/GameUI';
import { DeckBuilder } from './components/DeckBuilder';
import { Lootbox } from './components/Lootbox';
import '@fontsource/inter';

function App() {
  const { phase } = useCardGame();
  const { setBackgroundMusic, setHitSound, setSuccessSound, setLootboxSound } = useAudio();
  const { initializeCollection } = useDeckBuilder();

  useEffect(() => {
    initializeCollection();

    const bgMusic = new Audio('/sounds/background.mp3');
    bgMusic.loop = true;
    bgMusic.volume = 0.3;
    setBackgroundMusic(bgMusic);
    
    // Start playing background music
    bgMusic.play().catch(error => {
      console.log("Background music autoplay prevented:", error);
    });

    const hit = new Audio('/sounds/hit.mp3');
    setHitSound(hit);

    const success = new Audio('/sounds/success.mp3');
    setSuccessSound(success);

    const lootbox = new Audio('/sounds/success.mp3');
    setLootboxSound(lootbox);
  }, [setBackgroundMusic, setHitSound, setSuccessSound, setLootboxSound, initializeCollection]);

  return (
    <div className="w-full h-full">
      {phase === 'menu' && <Menu />}
      {phase === 'deck_builder' && <DeckBuilder />}
      {phase === 'lootbox' && <Lootbox />}
      {(phase === 'playing' || phase === 'victory' || phase === 'defeat') && <GameUI />}
    </div>
  );
}

export default App;
