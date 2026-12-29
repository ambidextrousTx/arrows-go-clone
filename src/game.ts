// Let's refine our approach with your insights in mind

import { PuzzleGrid } from './grid';
import { Arrow } from './arrow';

class Game {
  private grid: PuzzleGrid;
  private arrows: Arrow[]; // Keep track of all arrows
  private lives: number;
  private gameStatus: 'playing' | 'won' | 'lost';

  constructor(width: number, height: number, lives: number = 3) {
    this.grid = new PuzzleGrid(width, height);
    this.arrows = [];
    this.lives = lives;
    this.gameStatus = 'playing';
  }

  // This is where we'd use your reverse generation approach
  generatePuzzle(numArrows: number): void {
    // Your reverse approach logic would go here
    // But for now, let's focus on the core mechanics
  }

  // Move a single arrow - you said to keep it simple
  moveArrow(arrowId: string): boolean {
    const arrow = this.arrows.find(a => a.getId() === arrowId);
    
    if (!arrow) return false;

    // Check if arrow can move
    const nextPos = arrow.getNextPosition();
    
    // If it would escape, that's good!
    if (!this.grid.isValidPosition(nextPos.x, nextPos.y)) {
      // Arrow escapes - remove it from grid and list
      this.grid.removeArrow(arrow.getPosition().x, arrow.getPosition().y);
      this.arrows = this.arrows.filter(a => a.getId() !== arrowId);
      return true;
    }

    // Check for collision with other arrows
    const targetCell = this.grid.getCell(nextPos.x, nextPos.y);
    
    if (targetCell && !targetCell.isEmpty && targetCell.arrow) {
      // Collision - lose a life!
      this.lives--;
      if (this.lives <= 0) {
        this.gameStatus = 'lost';
      }
      return false;
    }

    // Safe move - update arrow position and grid
    const oldX = arrow.getPosition().x;
    const oldY = arrow.getPosition().y;
    
    this.grid.removeArrow(oldX, oldY);
    arrow.move(); // Actually move the arrow
    
    const newX = arrow.getPosition().x;
    const newY = arrow.getPosition().y;
    
    // Place arrow in new position (this might be where we want the "snake effect")
    this.grid.placeArrow(arrow);
    
    return true;
  }

  // Check if all arrows have escaped
  checkWinCondition(): boolean {
    return this.arrows.length === 0;
  }
}

