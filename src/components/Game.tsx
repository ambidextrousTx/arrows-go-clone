// components/Game.tsx

import React, { useState, useEffect, useCallback } from 'react';
import PuzzleGrid from '../lib/grid';
import Arrow from '../lib/arrow';

interface PuzzleGameProps {
  gridSize: { width: number; height: number };
  initialLives: number;
}

const PuzzleGame: React.FC<PuzzleGameProps> = ({ 
  gridSize, 
  initialLives 
}) => {
  const [grid, setGrid] = useState<PuzzleGrid['getGrid']>([]);
  const [lives, setLives] = useState<number>(initialLives);
  const [gameStatus, setGameStatus] = useState<'playing' | 'won' | 'lost'>('playing');
  const [selectedArrow, setSelectedArrow] = useState<string | null>(null);
  const [arrows, setArrows] = useState<Arrow[]>([]);

  // Initialize the game
  useEffect(() => {
    const newGrid = new PuzzleGrid(gridSize.width, gridSize.height);
    
    // For now, let's just populate with some sample arrows
    const sampleArrows: Arrow[] = [
      new Arrow('arrow1', 'right', 0, 1),
      new Arrow('arrow2', 'down', 2, 0),
      new Arrow('arrow3', 'left', 1, 2)
    ];

    // Place arrows in grid
    sampleArrows.forEach(arrow => {
      newGrid.placeArrow(arrow);
    });

    setGrid(newGrid.getGrid());
    setArrows(sampleArrows);
  }, [gridSize]);

  // Handle arrow selection
  const handleArrowSelect = useCallback((arrowId: string) => {
    setSelectedArrow(arrowId);
  }, []);

  // Move selected arrow
  const moveSelectedArrow = useCallback(() => {
    if (!selectedArrow || gameStatus !== 'playing') return;

    // This is where we'd implement the actual arrow movement logic
    console.log(`Moving arrow ${selectedArrow}`);
    
    // Update game state here
    // - Move arrow in grid
    // - Handle collisions and escapes
    // - Update lives and game status
    
    setSelectedArrow(null);
  }, [selectedArrow, gameStatus]);

  // Reset game
  const resetGame = useCallback(() => {
    setLives(initialLives);
    setGameStatus('playing');
    setSelectedArrow(null);
  }, [initialLives]);

  return (
    <div className="puzzle-game">
      <div className="game-header">
        <h2>Arrow Escape Puzzle</h2>
        <div className="lives-display">
          Lives: {lives}
        </div>
        <button onClick={resetGame} className="reset-button">
          Reset Game
        </button>
      </div>

      <div className="game-container">
        <div className="grid-display">
          {grid.map((row, y) => (
            <div key={y} className="grid-row">
              {row.map((cell, x) => (
                <div 
                  key={`${x}-${y}`} 
                  className={`grid-cell ${
                    cell.arrow ? 'occupied' : 'empty'
                  }`}
                  onClick={() => {
                    if (cell.arrow) {
                      handleArrowSelect(cell.arrow?.getId() || '');
                    }
                  }}
                >
                  {cell.arrow && (
                    <div className="arrow-display">
                      <span className={`arrow-icon arrow-${cell.arrow.getDirection()}`}>
                        {getArrowSymbol(cell.arrow.getDirection())}
                      </span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>

        <div className="game-controls">
          {selectedArrow && (
            <button 
              onClick={moveSelectedArrow}
              className="move-button"
            >
              Move Arrow {selectedArrow}
            </button>
          )}
          
          <div className="status-message">
            {gameStatus === 'won' && <span className="win-message">You Won!</span>}
            {gameStatus === 'lost' && <span className="lose-message">Game Over!</span>}
          </div>
        </div>
      </div>
    </div>
  );
};

// Helper function for arrow symbols
const getArrowSymbol = (direction: 'up' | 'down' | 'left' | 'right'): string => {
  const symbols = {
    up: '↑',
    down: '↓',
    left: '←',
    right: '→'
  };
  return symbols[direction];
};

export default PuzzleGame;

