import { useState } from 'react';
import { useCardGame } from '@/lib/stores/useCardGame';
import { useIsMobile } from '@/hooks/use-is-mobile';
import { Card } from './Card';
import { BattlefieldUnit } from './BattlefieldUnit';
import { Tower } from './Tower';
import { BonusCard, Tower as TowerType } from '@shared/cardGame';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, Pause } from 'lucide-react';

export function GameUI() {
  const {
    phase,
    turn,
    turnNumber,
    player,
    ai,
    battlefield,
    selectedCard,
    selectedUnit,
    combatLog,
    chatLog,
    isChatOpen,
    isPaused,
    selectCard,
    selectUnit,
    playCard,
    playBonusCard,
    attackWithUnit,
    endTurn,
    togglePause,
    toggleChat,
    addChatMessage,
    backToMenu
  } = useCardGame();
  
  const isMobile = useIsMobile();
  const [chatInput, setChatInput] = useState('');

  if (phase !== 'playing' && phase !== 'victory' && phase !== 'defeat') {
    return null;
  }

  const playerUnits = battlefield.filter(u => u.owner === 'player');
  const aiUnits = battlefield.filter(u => u.owner === 'ai');
  const canEndTurn = turn === 'player';

  const handleCardClick = (card: typeof selectedCard) => {
    if (!card || turn !== 'player') return;
    
    if (player.currentSupply < card.supplyCost) {
      return;
    }

    if (card.type === 'unit') {
      selectCard(selectedCard?.id === card.id ? null : card);
    } else {
      selectCard(card);
    }
  };

  const handlePlayCard = () => {
    if (!selectedCard || turn !== 'player') return;
    
    if (selectedCard.type === 'unit') {
      playCard(selectedCard);
    }
  };

  const handleUnitClick = (unit: typeof selectedUnit) => {
    if (!unit || turn !== 'player') return;

    if (selectedCard?.type === 'bonus') {
      if (unit.owner === 'player') {
        playBonusCard(selectedCard as BonusCard, unit);
      }
      return;
    }

    if (unit.owner === 'player' && !unit.hasAttacked) {
      selectUnit(selectedUnit?.instanceId === unit.instanceId ? null : unit);
    } else if (unit.owner === 'ai' && selectedUnit) {
      attackWithUnit(selectedUnit, unit);
    }
  };

  const handleTowerClick = (tower: TowerType) => {
    if (!selectedUnit || turn !== 'player' || selectedUnit.hasAttacked) return;
    attackWithUnit(selectedUnit, tower);
  };

  const handleSendMessage = () => {
    if (chatInput.trim()) {
      addChatMessage(`You: ${chatInput.trim()}`);
      setChatInput('');
    }
  };

  return (
    <div className="fixed inset-0 flex flex-col" style={{ background: 'radial-gradient(ellipse at center, #1a0f0f 0%, #000000 100%)' }}>
      <div className="flex-1 flex flex-col">
        <div className={`${isMobile ? 'p-2' : 'p-4'} bg-black/80 backdrop-blur-sm shadow-lg flex ${isMobile ? 'flex-col gap-2' : 'justify-between'} items-center border-b border-red-900/30`}>
          <div className={`flex ${isMobile ? 'gap-2 w-full justify-between' : 'gap-4'}`}>
            <div className={`bg-red-950/50 border border-red-900/40 rounded ${isMobile ? 'px-2 py-1' : 'px-4 py-2'}`}>
              <div className={`${isMobile ? 'text-[10px]' : 'text-xs'} text-red-600 font-semibold`} style={{ fontFamily: 'var(--font-menu)' }}>TURN</div>
              <div className={`${isMobile ? 'text-base' : 'text-lg'} font-bold text-red-200`}>{turnNumber}</div>
            </div>
            <div className={`bg-red-950/50 border border-red-900/40 rounded ${isMobile ? 'px-2 py-1' : 'px-4 py-2'}`}>
              <div className={`${isMobile ? 'text-[10px]' : 'text-xs'} text-red-600 font-semibold`} style={{ fontFamily: 'var(--font-menu)' }}>SUPPLY</div>
              <div className={`${isMobile ? 'text-base' : 'text-lg'} font-bold text-red-200`}>{player.currentSupply}/{player.maxSupply}</div>
            </div>
            <div className={`bg-red-950/50 border border-red-900/40 rounded ${isMobile ? 'px-2 py-1' : 'px-4 py-2'}`}>
              <div className={`${isMobile ? 'text-[10px]' : 'text-xs'} text-red-600 font-semibold`} style={{ fontFamily: 'var(--font-menu)' }}>DECK</div>
              <div className={`${isMobile ? 'text-base' : 'text-lg'} font-bold text-red-200`}>{player.deck.length}</div>
            </div>
          </div>

          <div className={`text-center ${isMobile ? 'hidden' : ''}`}>
            <div className="text-2xl font-bold" style={{ fontFamily: 'var(--font-menu)', color: turn === 'player' ? '#DC143C' : '#8B0000', letterSpacing: '2px' }}>
              {turn === 'player' ? 'YOUR TURN' : "AI'S TURN"}
            </div>
          </div>

          <div className="flex gap-2">
            <button
              onClick={toggleChat}
              className={`p-2 rounded border ${isMobile ? 'min-h-[44px] min-w-[44px]' : ''} ${
                isChatOpen 
                  ? 'bg-red-900 border-red-700 text-red-100' 
                  : 'bg-gray-900 border-gray-800 text-red-200 hover:bg-gray-800'
              }`}
            >
              <MessageSquare size={20} />
            </button>

            <button
              onClick={togglePause}
              className={`p-2 rounded border ${isMobile ? 'min-h-[44px] min-w-[44px]' : ''} bg-gray-900 border-gray-800 text-red-200 hover:bg-gray-800`}
            >
              <Pause size={20} />
            </button>

            <button
              onClick={endTurn}
              disabled={!canEndTurn}
              className={`
                ${isMobile ? 'px-4 py-2 text-sm min-h-[44px]' : 'px-6 py-3'} rounded font-bold text-red-100 shadow-lg border
                ${canEndTurn 
                  ? 'bg-gradient-to-r from-red-900 to-red-950 hover:from-red-800 hover:to-red-900 active:from-red-700 active:to-red-800 border-red-700/50 cursor-pointer' 
                  : 'bg-gray-900 border-gray-800 cursor-not-allowed opacity-50'
                }
              `}
              style={{ fontFamily: 'var(--font-menu)', letterSpacing: '2px' }}
            >
              {isMobile ? 'End' : 'End Turn'}
            </button>
          </div>
        </div>

        <div className="flex-1 flex flex-col px-4 py-2">
          <div className="flex justify-center gap-4 mb-4">
            {ai.towers.map(tower => (
              <Tower 
                key={tower.id} 
                tower={tower} 
                owner="ai"
                onClick={() => handleTowerClick(tower)}
                canAttack={!!selectedUnit && !selectedUnit.hasAttacked && aiUnits.length === 0}
              />
            ))}
          </div>

          <div className="flex justify-center gap-2 mb-4 min-h-[110px]">
            <AnimatePresence>
              {aiUnits.map(unit => (
                <BattlefieldUnit
                  key={unit.instanceId}
                  unit={unit}
                  onClick={() => handleUnitClick(unit)}
                  canAttack={!!selectedUnit && !selectedUnit.hasAttacked}
                />
              ))}
            </AnimatePresence>
          </div>

          <div className="flex-1 flex items-center justify-center">
            {selectedCard?.type === 'unit' && (
              <button
                onClick={handlePlayCard}
                className={`${isMobile ? 'px-6 py-3 text-base min-h-[50px]' : 'px-8 py-4'} bg-gradient-to-r from-amber-900 to-amber-950 text-amber-100 rounded font-bold shadow-lg hover:from-amber-800 hover:to-amber-900 active:from-amber-700 active:to-amber-800 border border-amber-700/50`}
                style={{ fontFamily: 'var(--font-menu)', letterSpacing: '2px' }}
              >
                DEPLOY {selectedCard.name.toUpperCase()}
              </button>
            )}
            {selectedCard?.type === 'bonus' && (
              <div className={`${isMobile ? 'text-sm' : 'text-lg'} font-bold text-amber-300`} style={{ fontFamily: 'var(--font-body)' }}>
                Select a friendly unit to buff
              </div>
            )}
          </div>

          <div className="flex justify-center gap-2 mb-4 min-h-[110px]">
            <AnimatePresence>
              {playerUnits.map(unit => (
                <BattlefieldUnit
                  key={unit.instanceId}
                  unit={unit}
                  onClick={() => handleUnitClick(unit)}
                  isSelected={selectedUnit?.instanceId === unit.instanceId}
                  canAttack={!unit.hasAttacked && turn === 'player'}
                />
              ))}
            </AnimatePresence>
          </div>

          <div className="flex justify-center gap-4 mb-4">
            {player.towers.map(tower => (
              <Tower key={tower.id} tower={tower} owner="player" />
            ))}
          </div>
        </div>

        <div className={`bg-black/80 backdrop-blur-sm shadow-lg ${isMobile ? 'p-2' : 'p-4'} border-t border-amber-900/30`}>
          <div className={`flex ${isMobile ? 'gap-1 overflow-x-auto pb-1 scrollbar-thin scrollbar-thumb-amber-900 scrollbar-track-black/50' : 'gap-2'} justify-center mb-2`} style={{ WebkitOverflowScrolling: 'touch' }}>
            {player.hand.map((card, idx) => (
              <Card
                key={`${card.id}-${idx}`}
                card={card}
                onClick={() => handleCardClick(card)}
                isSelected={selectedCard?.id === card.id}
                disabled={player.currentSupply < card.supplyCost || turn !== 'player'}
              />
            ))}
          </div>
          
          <div className={`bg-gray-800/70 border border-gray-700 rounded-lg p-2 ${isMobile ? 'h-16' : 'h-20'} overflow-y-auto scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-gray-900`} style={{ WebkitOverflowScrolling: 'touch' }}>
            <div className={`${isMobile ? 'text-[10px]' : 'text-xs'} text-gray-300 space-y-0.5`}>
              {combatLog.slice(-5).map((log, idx) => (
                <div key={idx} className="leading-relaxed">{log}</div>
              ))}
              {combatLog.length === 0 && (
                <div className="text-gray-500 italic">Combat events will appear here</div>
              )}
            </div>
          </div>
        </div>
      </div>

      {isChatOpen && (
        <div className="absolute right-4 top-20 w-80 bg-black/90 backdrop-blur-sm border border-red-900/50 rounded-lg shadow-2xl p-3 z-40">
          <h3 className="text-sm font-bold text-red-400 mb-2" style={{ fontFamily: 'var(--font-menu)' }}>CHAT</h3>
          <div className="bg-gray-900/50 border border-gray-800 rounded p-2 h-40 overflow-y-auto mb-2 scrollbar-thin scrollbar-thumb-red-900 scrollbar-track-gray-900">
            <div className="text-xs text-gray-300 space-y-1">
              {chatLog.map((msg, idx) => (
                <div key={idx} className="leading-relaxed">{msg}</div>
              ))}
              {chatLog.length === 0 && (
                <div className="text-gray-500 italic">Chat messages will appear here</div>
              )}
            </div>
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Type a message..."
              className="flex-1 bg-gray-900 border border-gray-800 text-gray-200 text-sm rounded px-2 py-1 focus:outline-none focus:border-red-700"
            />
            <button
              onClick={handleSendMessage}
              className="px-3 py-1 bg-red-900 border border-red-700 text-red-100 rounded text-sm font-bold hover:bg-red-800"
            >
              Send
            </button>
          </div>
        </div>
      )}

      {isPaused && (
        <div className="absolute inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-gradient-to-b from-red-950 to-black border-2 border-red-600 rounded-lg p-8 shadow-2xl text-center max-w-sm"
          >
            <h2 className="text-3xl font-bold text-red-400 mb-6" style={{ fontFamily: 'var(--font-title)', letterSpacing: '3px' }}>
              PAUSED
            </h2>
            
            <div className="flex flex-col gap-3">
              <button
                onClick={togglePause}
                className="px-8 py-3 bg-gradient-to-r from-red-900 to-red-950 hover:from-red-800 hover:to-red-900 text-red-100 rounded font-bold border border-red-700/50"
                style={{ fontFamily: 'var(--font-menu)', letterSpacing: '2px' }}
              >
                CONTINUE
              </button>
              
              <button
                onClick={backToMenu}
                className="px-8 py-3 bg-gray-900 hover:bg-gray-800 text-red-200 rounded font-bold border border-gray-800"
                style={{ fontFamily: 'var(--font-menu)', letterSpacing: '2px' }}
              >
                QUIT TO MENU
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {(phase === 'victory' || phase === 'defeat') && (
        <div className="absolute inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="bg-gradient-to-b from-red-950 to-black border-2 rounded-2xl p-8 shadow-2xl text-center"
            style={{ borderColor: phase === 'victory' ? '#10b981' : '#8B0000' }}
          >
            <div className={`${isMobile ? 'text-4xl' : 'text-6xl'} font-bold mb-4 ${phase === 'victory' ? 'text-emerald-400' : 'text-red-600'}`} style={{ fontFamily: 'var(--font-title)', letterSpacing: isMobile ? '2px' : '4px' }}>
              {phase === 'victory' ? 'VICTORY!' : 'DEFEAT!'}
            </div>
            <div className={`${isMobile ? 'text-lg' : 'text-2xl'} mb-6 text-red-200`} style={{ fontFamily: 'var(--font-body)' }}>
              {phase === 'victory' 
                ? 'You destroyed the enemy main tower!' 
                : 'Your main tower was destroyed!'
              }
            </div>
            <button
              onClick={() => window.location.reload()}
              className={`${isMobile ? 'px-6 py-3 text-base min-h-[50px]' : 'px-8 py-4'} bg-gradient-to-r from-red-900 to-red-950 text-red-100 rounded font-bold shadow-lg hover:from-red-800 hover:to-red-900 active:from-red-700 active:to-red-800 border border-red-700/50`}
              style={{ fontFamily: 'var(--font-menu)', letterSpacing: '2px' }}
            >
              PLAY AGAIN
            </button>
          </motion.div>
        </div>
      )}
    </div>
  );
}
