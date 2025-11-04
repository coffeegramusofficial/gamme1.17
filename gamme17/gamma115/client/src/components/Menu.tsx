import { useCardGame } from '@/lib/stores/useCardGame';
import { useDeckBuilder } from '@/lib/stores/useDeckBuilder';
import { useAudio } from '@/lib/stores/useAudio';
import { useIsMobile } from '@/hooks/use-is-mobile';
import { motion } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';

export function Menu() {
  const { startGame, openDeckBuilder, openLootbox } = useCardGame();
  const { getActiveDeck } = useDeckBuilder();
  const { backgroundMusic, isMuted, toggleMute } = useAudio();
  const isMobile = useIsMobile();

  const handleStartGame = () => {
    if (backgroundMusic && isMuted === false && backgroundMusic.paused) {
      backgroundMusic.play().catch(error => {
        console.log("Background music play prevented:", error);
      });
    }
    startGame(getActiveDeck());
  };

  const handleOpenDeckBuilder = () => {
    if (backgroundMusic && isMuted === false && backgroundMusic.paused) {
      backgroundMusic.play().catch(error => {
        console.log("Background music play prevented:", error);
      });
    }
    openDeckBuilder();
  };

  const handleOpenLootbox = () => {
    if (backgroundMusic && isMuted === false && backgroundMusic.paused) {
      backgroundMusic.play().catch(error => {
        console.log("Background music play prevented:", error);
      });
    }
    openLootbox();
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center" style={{ background: 'radial-gradient(ellipse at center, #0a0505 0%, #000000 100%)' }}>
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={toggleMute}
        className="fixed top-4 right-4 p-3 rounded-full bg-black/60 backdrop-blur-sm border border-red-900/50 shadow-lg hover:bg-black/80 transition-colors z-50"
        aria-label={isMuted ? 'Unmute sound' : 'Mute sound'}
      >
        {isMuted ? (
          <VolumeX className="w-6 h-6 text-red-600" />
        ) : (
          <Volume2 className="w-6 h-6 text-red-400" />
        )}
      </motion.button>

      <div className="fixed bottom-4 left-4 text-gray-600 text-xs" style={{ fontFamily: 'var(--font-body)' }}>
        Студия Марка Минченко
      </div>

      <div className="fixed bottom-4 right-4 text-gray-600 text-xs" style={{ fontFamily: 'var(--font-body)' }}>
        v.1.16 (Alpha)
      </div>

      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <motion.h1
          initial={{ scale: 1, opacity: 0.8 }}
          animate={{ scale: [1, 1.02, 1], opacity: [0.8, 1, 0.8] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className={`${isMobile ? 'text-4xl' : 'text-7xl'} mb-12`}
          style={{ 
            fontFamily: 'var(--font-title)',
            background: 'linear-gradient(135deg, #4a0000 0%, #8B0000 50%, #DC143C 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            filter: 'drop-shadow(0 0 30px rgba(139, 0, 0, 0.5))',
            fontWeight: 900,
            letterSpacing: isMobile ? '3px' : '6px'
          }}
        >
          TOWER TACTICS
        </motion.h1>

        <div className={`flex ${isMobile ? 'flex-col' : 'flex-col'} gap-4 max-w-sm mx-auto`}>
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(139, 0, 0, 0.6)' }}
            whileTap={{ scale: 0.95 }}
            onClick={handleStartGame}
            className={`${isMobile ? 'px-8 py-4 text-lg' : 'px-12 py-5 text-xl'} font-bold text-red-100 rounded shadow-2xl border-2 border-red-900/60 min-h-[60px]`}
            style={{ 
              fontFamily: 'var(--font-menu)',
              background: 'linear-gradient(135deg, #2a0a0a 0%, #4a0000 100%)',
              boxShadow: '0 4px 20px rgba(139, 0, 0, 0.4)',
              letterSpacing: '2px'
            }}
          >
            QUICK PLAY
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(139, 0, 0, 0.6)' }}
            whileTap={{ scale: 0.95 }}
            onClick={handleOpenDeckBuilder}
            className={`${isMobile ? 'px-8 py-4 text-lg' : 'px-12 py-5 text-xl'} font-bold text-red-100 rounded shadow-2xl border-2 border-red-900/60 min-h-[60px]`}
            style={{ 
              fontFamily: 'var(--font-menu)',
              background: 'linear-gradient(135deg, #1a0505 0%, #3a0000 100%)',
              boxShadow: '0 4px 20px rgba(139, 0, 0, 0.4)',
              letterSpacing: '2px'
            }}
          >
            DECK BUILDER
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(139, 0, 0, 0.6)' }}
            whileTap={{ scale: 0.95 }}
            onClick={handleOpenLootbox}
            className={`${isMobile ? 'px-8 py-4 text-lg' : 'px-12 py-5 text-xl'} font-bold text-red-100 rounded shadow-2xl border-2 border-red-900/60 min-h-[60px]`}
            style={{ 
              fontFamily: 'var(--font-menu)',
              background: 'linear-gradient(135deg, #1a0505 0%, #3a0000 100%)',
              boxShadow: '0 4px 20px rgba(139, 0, 0, 0.4)',
              letterSpacing: '2px'
            }}
          >
            LOOTBOX
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}
