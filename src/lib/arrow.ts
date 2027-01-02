// Arrow.ts

import { Direction, GridCell } from './types';

class Arrow {
  private id: string;
  private direction: Direction;
  private position: { x: number; y: number };

  constructor(id: string, direction: Direction, x: number, y: number) {
    this.id = id;
    this.direction = direction;
    this.position = { x, y };
  }

  // Getters
  getId(): string {
    return this.id;
  }

  getDirection(): Direction {
    return this.direction;
  }

  getPosition(): { x: number; y: number } {
    return this.position;
  }

  // Move arrow in its direction
  move(): { x: number; y: number } {
    const newPosition = { ...this.position };
    
    switch (this.direction) {
      case 'up':
        newPosition.y -= 1;
        break;
      case 'down':
        newPosition.y += 1;
        break;
      case 'left':
        newPosition.x -= 1;
        break;
      case 'right':
        newPosition.x += 1;
        break;
    }

    this.position = newPosition;
    return newPosition;
  }

  // Update position (useful for path tracking)
  updatePosition(x: number, y: number): void {
    this.position = { x, y };
  }

  // Check if arrow can move in its direction
  canMove(grid: GridCell[][]): boolean {
    const nextPosition = this.getNextPosition();
    
    // Check if next position is within bounds
    if (nextPosition.x < 0 || nextPosition.x >= grid[0].length ||
        nextPosition.y < 0 || nextPosition.y >= grid.length) {
      return true; // Can escape!
    }

    // Check if next position is occupied
    const cell = grid[nextPosition.y][nextPosition.x];
    return cell.isEmpty;
  }

  // Get next position without actually moving
  getNextPosition(): { x: number; y: number } {
    const newPosition = { ...this.position };
    
    switch (this.direction) {
      case 'up':
        newPosition.y -= 1;
        break;
      case 'down':
        newPosition.y += 1;
        break;
      case 'left':
        newPosition.x -= 1;
        break;
      case 'right':
        newPosition.x += 1;
        break;
    }

    return newPosition;
  }
}

export default Arrow;

