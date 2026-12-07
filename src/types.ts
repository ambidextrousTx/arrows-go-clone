export type Direction = 'up' | 'down' | 'left' | 'right';

export interface Arrow {
  id: string;
  direction: Direction;
  position: {x: number, y: number};
}

export interface GridCell {
  arrow?: Arrow;
  isEmpty: boolean;
}

export type Grid = GridCell[][];
