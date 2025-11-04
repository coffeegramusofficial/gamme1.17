import { useState } from 'react';
import { useCardGame } from '@/lib/stores/useCardGame';
import { useDeckBuilder } from '@/lib/stores/useDeckBuilder';
import { useAudio } from '@/lib/stores/useAudio';
import { useIsMobile } from '@/hooks/use-is-mobile';
import { ALL_CARDS } from '@shared/cardDatabase';
import { GameCard } from '@shared/cardGame';
import { Card } from './Card';
import { motion, AnimatePresence } from 'framer-motion';

export function Lootbox() {
  const { backToMenu } = useCardGame();
  const { lootboxCount, unlockCard } = useDeckBuilder();
  const { playLootbox } = useAudio();
  const isMobile = useIsMobile();
  const [isOpening, setIsOpening] = useState(false);
  const [wonCard, setWonCard] = useState<GameCard | null>(null);
  const [rouletteCards, setRouletteCards] = useState<GameCard[]>([]);
  const [scrollPosition, setScrollPosition] = useState(0);

  const openLootbox = () => {
    if (lootboxCount === 0 || isOpening) return;

    setIsOpening(true);
    playLootbox();

    const randomWinIndex = Math.floor(Math.random() * ALL_CARDS.length);
    const wonCardItem = ALL_CARDS[randomWinIndex];
    
    const cards: GameCard[] = [];
    for (let i = 0; i < 50; i++) {
      if (i === 35) {
        cards.push(wonCardItem);
      } else {
        const randomIndex = Math.floor(Math.random() * ALL_CARDS.length);
        cards.push(ALL_CARDS[randomIndex]);
      }
    }

    setRouletteCards(cards);
    setScrollPosition(0);

    setTimeout(() => {
      const finalPosition = -(35 * (isMobile ? 140 : 120) - (isMobile ? 150 : 200));
      setScrollPosition(finalPosition);
    }, 100);

    setTimeout(() => {
      setWonCard(wonCardItem);
      unlockCard(wonCardItem.id);
      setIsOpening(false);
    }, 5000);
  };

  const closeWonCard = () => {
    setWonCard(null);
    setRouletteCards([]);
    setScrollPosition(0);
  };

  return (
    <div className="fixed inset-0 flex flex-col" style={{ background: 'radial-gradient(ellipse at center, #0a0505 0%, #000000 100%)' }}>
      <div className={`${isMobile ? 'p-3' : 'p-6'} bg-black/80 backdrop-blur-sm shadow-lg border-b border-red-900/30`}>
        <div className={`flex ${isMobile ? 'flex-col gap-3' : 'justify-between items-center'}`}>
          <div>
            <h1 className={`${isMobile ? 'text-2xl' : 'text-4xl'} font-bold text-red-400`} style={{ fontFamily: 'var(--font-title)', letterSpacing: isMobile ? '2px' : '4px' }}>
              TRIBE 1 LOOTBOX
            </h1>
            <p className={`${isMobile ? 'text-xs' : 'text-sm'} text-red-700 mt-1`} style={{ fontFamily: 'var(--font-body)' }}>
              Open lootboxes to unlock new cards
            </p>
          </div>

          <div className="flex gap-3 items-center">
            <div className="text-center bg-red-950/50 border border-red-900/50 rounded px-4 py-2">
              <div className="text-xs text-red-400">LOOTBOXES</div>
              <div className="text-3xl font-bold text-red-200">{lootboxCount}</div>
            </div>

            <button
              onClick={backToMenu}
              className={`${isMobile ? 'px-4 py-2 text-sm' : 'px-6 py-3'} bg-gray-900 border border-gray-800 text-red-200 rounded font-bold hover:bg-gray-800 min-h-[44px]`}
              style={{ fontFamily: 'var(--font-menu)' }}
            >
              ← BACK
            </button>
          </div>
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center p-8">
        {!isOpening && rouletteCards.length === 0 && (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-center"
          >
            <div className="mb-8">
              <motion.div
                animate={{ rotateY: [0, 360] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                className="w-32 h-32 mx-auto mb-4 bg-gradient-to-br from-red-900 to-black border-4 border-red-600 rounded-lg shadow-2xl flex items-center justify-center"
              >
                <div className="text-4xl">📦</div>
              </motion.div>
              <h2 className="text-3xl font-bold text-red-400 mb-2" style={{ fontFamily: 'var(--font-title)' }}>
                TRIBE 1
              </h2>
              <p className="text-red-700" style={{ fontFamily: 'var(--font-body)' }}>
                Slavic & Norse Mythology Cards
              </p>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={openLootbox}
              disabled={lootboxCount === 0}
              className={`px-12 py-4 text-xl font-bold rounded border-2 min-h-[60px] ${
                lootboxCount > 0
                  ? 'bg-gradient-to-r from-red-900 to-red-950 text-red-100 border-red-700 hover:from-red-800 hover:to-red-900'
                  : 'bg-gray-900 text-gray-600 border-gray-800 cursor-not-allowed opacity-50'
              }`}
              style={{ fontFamily: 'var(--font-menu)', letterSpacing: '2px' }}
            >
              OPEN LOOTBOX
            </motion.button>
          </motion.div>
        )}

        {isOpening && rouletteCards.length > 0 && (
          <div className="relative w-full max-w-4xl h-64 overflow-hidden">
            <div className="absolute top-1/2 left-1/2 w-1 h-full bg-red-500 z-10 transform -translate-x-1/2 -translate-y-1/2 shadow-lg"></div>
            
            <motion.div
              className="flex gap-2 absolute"
              style={{ left: '50%' }}
              animate={{ x: scrollPosition }}
              transition={{ duration: 4.5, ease: [0.25, 0.1, 0.25, 1] }}
            >
              {rouletteCards.map((card, index) => (
                <div key={index} className={`flex-shrink-0 ${isMobile ? 'w-32' : 'w-28'}`}>
                  <Card card={card} />
                </div>
              ))}
            </motion.div>
          </div>
        )}

        <AnimatePresence>
          {wonCard && !isOpening && (
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0, rotate: 180 }}
              className="fixed inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center z-50"
            >
              <div className="bg-gradient-to-b from-red-950 to-black border-4 border-red-600 rounded-lg p-8 shadow-2xl max-w-md text-center">
                <h2 className="text-4xl font-bold text-red-400 mb-6" style={{ fontFamily: 'var(--font-title)', letterSpacing: '3px' }}>
                  UNLOCKED!
                </h2>
                
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="mb-6"
                >
                  <Card card={wonCard} />
                </motion.div>

                <button
                  onClick={closeWonCard}
                  className="w-full px-6 py-3 bg-gradient-to-r from-red-900 to-red-950 hover:from-red-800 hover:to-red-900 text-red-100 rounded font-bold shadow-lg border border-red-700/50"
                  style={{ fontFamily: 'var(--font-menu)', letterSpacing: '2px' }}
                >
                  CONTINUE
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
