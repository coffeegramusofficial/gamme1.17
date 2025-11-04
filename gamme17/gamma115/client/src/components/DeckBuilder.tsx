import { useState, useMemo } from 'react';
import { useDeckBuilder } from '@/lib/stores/useDeckBuilder';
import { useCardGame } from '@/lib/stores/useCardGame';
import { useAudio } from '@/lib/stores/useAudio';
import { useIsMobile } from '@/hooks/use-is-mobile';
import { ALL_CARDS, UNIT_CARDS, BONUS_CARDS } from '@shared/cardDatabase';
import { GameCard } from '@shared/cardGame';
import { Card } from './Card';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, Package } from 'lucide-react';

export function DeckBuilder() {
  const { currentDeck, addCardToDeck, removeCardFromDeck, saveDeck, resetDeck, lootboxCount, openLootbox, isCardUnlocked, addLootbox } = useDeckBuilder();
  const { startGame, backToMenu } = useCardGame();
  const { playLootbox } = useAudio();
  const isMobile = useIsMobile();
  const [deckName, setDeckName] = useState('My Deck');
  const [filter, setFilter] = useState<'all' | 'units' | 'bonus'>('all');
  const [showLootbox, setShowLootbox] = useState(false);
  const [unlockedCards, setUnlockedCards] = useState<GameCard[]>([]);

  const unitCount = currentDeck.filter(c => c.type === 'unit').length;
  const bonusCount = currentDeck.filter(c => c.type === 'bonus').length;
  const isComplete = unitCount === 12 && bonusCount === 4;

  const filteredCards = useMemo(() => {
    if (filter === 'units') return UNIT_CARDS;
    if (filter === 'bonus') return BONUS_CARDS;
    return ALL_CARDS;
  }, [filter]);

  const handleCardClick = (card: GameCard) => {
    if (!isCardUnlocked(card.id)) return;
    
    const inDeck = currentDeck.filter(c => c.id === card.id).length;
    if (inDeck === 0) {
      addCardToDeck(card);
    } else if (inDeck === 1) {
      addCardToDeck(card);
    } else {
      removeCardFromDeck(card);
    }
  };

  const handleOpenLootbox = () => {
    const cards = openLootbox();
    setUnlockedCards(cards);
    if (cards.length > 0) {
      playLootbox();
      setShowLootbox(true);
    }
  };

  const handleSaveAndPlay = () => {
    if (isComplete) {
      saveDeck(deckName);
      startGame(currentDeck);
    }
  };

  const getCardCount = (cardId: string) => {
    return currentDeck.filter(c => c.id === cardId).length;
  };

  return (
    <div className="fixed inset-0 flex flex-col" style={{ background: 'radial-gradient(ellipse at center, #1a0f0f 0%, #000000 100%)' }}>
      <div className={`${isMobile ? 'p-2' : 'p-4'} bg-black/80 backdrop-blur-sm shadow-lg border-b border-amber-900/30`}>
        <div className={`flex ${isMobile ? 'flex-col gap-2' : 'justify-between'} items-center`}>
          <div className={`${isMobile ? 'w-full' : ''}`}>
            <h1 className={`${isMobile ? 'text-xl' : 'text-3xl'} font-bold text-amber-400`} style={{ fontFamily: 'var(--font-title)', letterSpacing: isMobile ? '1px' : '3px' }}>DECK BUILDER</h1>
            <p className={`${isMobile ? 'text-xs' : 'text-sm'} text-amber-700`} style={{ fontFamily: 'var(--font-body)' }}>Build your 16-card deck (12 units + 4 bonus cards)</p>
          </div>

          <div className={`flex ${isMobile ? 'gap-2 w-full flex-wrap' : 'gap-4'} items-center`}>
            <button
              onClick={backToMenu}
              className={`${isMobile ? 'px-3 py-2 text-sm min-h-[44px]' : 'px-4 py-2'} bg-gray-900 border border-gray-800 text-amber-200 rounded font-bold hover:bg-gray-800 active:bg-gray-700`}
              style={{ fontFamily: 'var(--font-menu)' }}
            >
              ← BACK
            </button>

            <button
              onClick={handleOpenLootbox}
              disabled={lootboxCount === 0}
              className={`${isMobile ? 'px-3 py-2 text-sm min-h-[44px]' : 'px-4 py-2'} rounded font-bold border flex items-center gap-2 ${
                lootboxCount > 0
                  ? 'bg-gradient-to-r from-amber-900 to-amber-950 hover:from-amber-800 hover:to-amber-900 active:from-amber-700 active:to-amber-800 border-amber-700/50 text-amber-100'
                  : 'bg-gray-900 border-gray-800 text-gray-600 cursor-not-allowed opacity-50'
              }`}
              style={{ fontFamily: 'var(--font-menu)' }}
            >
              <Package size={isMobile ? 16 : 18} />
              {isMobile ? `BOX (${lootboxCount})` : `LOOTBOX (${lootboxCount})`}
            </button>

            <div className="text-center">
              <div className="text-xs text-gray-400">Units</div>
              <div className={`text-2xl font-bold ${unitCount === 12 ? 'text-emerald-400' : 'text-amber-400'}`}>
                {unitCount}/12
              </div>
            </div>
            <div className="text-center">
              <div className="text-xs text-gray-400">Bonus</div>
              <div className={`text-2xl font-bold ${bonusCount === 4 ? 'text-emerald-400' : 'text-amber-400'}`}>
                {bonusCount}/4
              </div>
            </div>

            <button
              onClick={() => resetDeck()}
              className={`${isMobile ? 'px-3 py-2 text-sm min-h-[44px]' : 'px-4 py-2'} bg-red-700 border border-red-600 text-white rounded-lg font-bold hover:bg-red-600 active:bg-red-500`}
            >
              {isMobile ? 'Clear' : 'Clear Deck'}
            </button>

            <button
              onClick={handleSaveAndPlay}
              disabled={!isComplete}
              className={`${isMobile ? 'px-4 py-2 text-sm min-h-[44px]' : 'px-6 py-3'} rounded font-bold text-amber-100 shadow-lg border ${
                isComplete
                  ? 'bg-gradient-to-r from-amber-900 to-amber-950 hover:from-amber-800 hover:to-amber-900 active:from-amber-700 active:to-amber-800 border-amber-700/50 cursor-pointer'
                  : 'bg-gray-900 border-gray-800 cursor-not-allowed opacity-50'
              }`}
              style={{ fontFamily: 'var(--font-menu)', letterSpacing: isMobile ? '1px' : '2px' }}
            >
              {isMobile ? 'Play' : 'Save & Play'}
            </button>
          </div>
        </div>
      </div>

      <div className={`${isMobile ? 'p-2' : 'p-4'} bg-gray-900/60 backdrop-blur-sm border-b border-purple-500/20`}>
        <div className="flex gap-2 mb-2 overflow-x-auto pb-1">
          <button
            onClick={() => setFilter('all')}
            className={`${isMobile ? 'px-3 py-2 text-xs' : 'px-4 py-2'} rounded-lg font-semibold border min-h-[44px] whitespace-nowrap ${
              filter === 'all' ? 'bg-purple-600 border-purple-500 text-white' : 'bg-gray-800 border-gray-700 text-gray-300'
            }`}
          >
            {isMobile ? 'All' : 'All Cards'}
          </button>
          <button
            onClick={() => setFilter('units')}
            className={`${isMobile ? 'px-3 py-2 text-xs' : 'px-4 py-2'} rounded-lg font-semibold border min-h-[44px] whitespace-nowrap ${
              filter === 'units' ? 'bg-blue-600 border-blue-500 text-white' : 'bg-gray-800 border-gray-700 text-gray-300'
            }`}
          >
            {isMobile ? 'Units' : 'Units Only'}
          </button>
          <button
            onClick={() => setFilter('bonus')}
            className={`${isMobile ? 'px-3 py-2 text-xs' : 'px-4 py-2'} rounded-lg font-semibold border min-h-[44px] whitespace-nowrap ${
              filter === 'bonus' ? 'bg-pink-600 border-pink-500 text-white' : 'bg-gray-800 border-gray-700 text-gray-300'
            }`}
          >
            {isMobile ? 'Bonus' : 'Bonus Only'}
          </button>
        </div>

        <div className="bg-purple-900/30 border border-purple-500/30 rounded-lg p-3 max-h-[200px] overflow-y-auto">
          <div className="text-sm font-bold text-purple-300 mb-2 sticky top-0 bg-purple-900/50 backdrop-blur-sm py-1">Current Deck ({currentDeck.length}/16)</div>
          <div className="flex flex-wrap gap-2">
            {currentDeck.map((card, idx) => (
              <div key={`deck-${card.id}-${idx}`} className="relative cursor-pointer" onClick={() => removeCardFromDeck(card)}>
                <Card card={card} />
              </div>
            ))}
            {currentDeck.length === 0 && (
              <div className="text-gray-500 text-sm italic py-2">Click cards below to add them to your deck</div>
            )}
          </div>
        </div>
      </div>

      <div className={`flex-1 overflow-y-auto ${isMobile ? 'p-2' : 'p-4'} overscroll-contain`} style={{ WebkitOverflowScrolling: 'touch' }}>
        <div className={`grid ${isMobile ? 'grid-cols-3' : 'grid-cols-6'} gap-3 pb-4`}>
          {filteredCards.map((card) => {
            const count = getCardCount(card.id);
            const maxCopies = 2;
            const canAdd = count < maxCopies;

            const locked = !isCardUnlocked(card.id);
            
            return (
              <div key={card.id} className="relative">
                <Card 
                  card={card} 
                  onClick={() => handleCardClick(card)}
                  disabled={locked || (!canAdd && count === 0)}
                />
                {locked && (
                  <div className="absolute inset-0 bg-black/80 rounded-lg flex flex-col items-center justify-center gap-1">
                    <Lock className="w-8 h-8 text-amber-600" />
                    <div className="text-xs font-bold text-amber-200" style={{ fontFamily: 'var(--font-menu)' }}>LOCKED</div>
                  </div>
                )}
                {!locked && count > 0 && (
                  <div className="absolute -top-2 -right-2 bg-emerald-600 border border-emerald-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold shadow-lg">
                    {count}
                  </div>
                )}
                {!locked && count >= maxCopies && (
                  <div className="absolute inset-0 bg-black/40 rounded-lg flex items-center justify-center">
                    <div className="bg-amber-600 border border-amber-500 text-white px-2 py-1 rounded text-xs font-bold shadow-lg">
                      MAX
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {showLootbox && (
          <div className="absolute inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center z-50">
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0, rotate: 180 }}
              className="bg-gradient-to-b from-amber-950 to-black border-2 border-amber-600 rounded-lg p-8 shadow-2xl max-w-2xl"
            >
              <h2 className="text-3xl font-bold text-amber-400 mb-4 text-center" style={{ fontFamily: 'var(--font-title)', letterSpacing: '3px' }}>
                CARDS UNLOCKED!
              </h2>
              
              <div className="flex gap-4 justify-center mb-6">
                {unlockedCards.map((card, idx) => (
                  <motion.div
                    key={card.id}
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.2 }}
                  >
                    <Card card={card} />
                  </motion.div>
                ))}
              </div>

              <button
                onClick={() => setShowLootbox(false)}
                className="w-full px-6 py-3 bg-gradient-to-r from-amber-900 to-amber-950 hover:from-amber-800 hover:to-amber-900 text-amber-100 rounded font-bold shadow-lg border border-amber-700/50"
                style={{ fontFamily: 'var(--font-menu)', letterSpacing: '2px' }}
              >
                CONTINUE
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
