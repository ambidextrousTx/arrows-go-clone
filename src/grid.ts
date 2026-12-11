// Grid.ts - The core grid implementation

import { Arrow, Direction, Grid, GridCell } from './types';

class PuzzleGrid {
  private grid: Grid;
  private width: number;
  private height: number;

  constructor(width: number, height: number) {
    this.width = width;
    this.height = height;
    this.grid = this.initializeGrid(width, height);
  }

  // Initialize empty grid
  private initializeGrid(width: number, height: number): Grid {
    const grid: Grid = [];
    for (let y = 0; y < height; y++) {
      const row: GridCell[] = [];
      for (let x = 0; x < width; x++) {
        row.push({ isEmpty: true });
      }
      grid.push(row);
    }
    return grid;
  }

  // Get grid dimensions
  getWidth(): number {
    return this.width;
  }

  getHeight(): number {
    return this.height;
  }

  // Get cell at position
  getCell(x: number, y: number): GridCell | null {
    if (x < 0 || x >= this.width || y < 0 || y >= this.height) {
      return null;
    }
    return this.grid[y][x];
  }

  // Place an arrow at position
  placeArrow(arrow: Arrow): boolean {
    const cell = this.getCell(arrow.position.x, arrow.position.y);
    
    if (!cell || !cell.isEmpty) {
      return false; // Position is occupied or invalid
    }

    this.grid[arrow.position.y][arrow.position.x] = {
      arrow,
      isEmpty: false
    };

    return true;
  }

  // Remove arrow from position
  removeArrow(x: number, y: number): boolean {
    const cell = this.getCell(x, y);
    
    if (!cell || cell.isEmpty) {
      return false; // No arrow to remove
    }

    this.grid[y][x] = { isEmpty: true };
    return true;
  }

  // Get all arrows in the grid
  getAllArrows(): Arrow[] {
    const arrows: Arrow[] = [];
    for (let y = 0; y < this.height; y++) {
      for (let x = 0; x < this.width; x++) {
        const cell = this.grid[y][x];
        if (cell.arrow) {
          arrows.push(cell.arrow);
        }
      }
    }
    return arrows;
  }

  // Check if a position is valid (within grid bounds)
  isValidPosition(x: number, y: number): boolean {
    return x >= 0 && x < this.width && y >= 0 && y < this.height;
  }

  // Get grid for React rendering
  getGrid(): Grid {
    return this.grid;
  }

  // Reset grid to empty state
  reset(): void {
    this.grid = this.initializeGrid(this.width, this.height);
  }
}

export default PuzzleGrid;

