import { INF } from "./constants";
import { cloneGrid, getActiveExits, inBounds, isBlocked } from "./grid";
import { Cell } from "./types";

const NEIGHBORS = [
  [1, 0],
  [-1, 0],
  [0, 1],
  [0, -1],
] as const;

export function calculateBfsDistanceMap(grid: Cell[][]): Cell[][] {
  const next = cloneGrid(grid);
  const queue: Array<[number, number]> = [];

  for (const row of next) {
    for (const cell of row) {
      cell.bfsDistance = INF;
    }
  }

  for (const exit of getActiveExits(next)) {
    next[exit.y][exit.x].bfsDistance = 0;
    queue.push([exit.x, exit.y]);
  }

  let head = 0;
  while (head < queue.length) {
    const [x, y] = queue[head++];
    const current = next[y][x];
    for (const [dx, dy] of NEIGHBORS) {
      const nx = x + dx;
      const ny = y + dy;
      if (!inBounds(next, nx, ny)) continue;
      const neighbor = next[ny][nx];
      if (isBlocked(neighbor)) continue;
      const dist = current.bfsDistance + 1;
      if (dist < neighbor.bfsDistance) {
        neighbor.bfsDistance = dist;
        queue.push([nx, ny]);
      }
    }
  }

  return next;
}
