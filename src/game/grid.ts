import { INF } from "./constants";
import { Level, Cell, DirectionSign } from "./types";

export function createGridFromLevel(level: Level): Cell[][] {
  const width = Math.max(...level.grid.map((row) => row.length));
  return level.grid.map((row, y) =>
    row.padEnd(width, " ").split("").map((char, x) => {
      const type = char === "#" ? "wall" : char === "E" ? "exit" : char === "I" ? "entry" : char === "B" ? "barrier" : "empty";
      return {
        x,
        y,
        type,
        density: 0,
        bfsDistance: INF,
        hasAgent: false,
        heat: "safe",
        exitActive: type === "exit",
        entryActive: type === "entry",
      };
    }),
  );
}

export function cloneGrid(grid: Cell[][]): Cell[][] {
  return grid.map((row) => row.map((cell) => ({ ...cell })));
}

export function inBounds(grid: Cell[][], x: number, y: number) {
  return y >= 0 && y < grid.length && x >= 0 && x < (grid[y]?.length ?? 0);
}

export function isBlocked(cell: Cell) {
  return cell.type === "wall" || cell.type === "barrier";
}

export function isWalkable(cell: Cell) {
  return !isBlocked(cell);
}

export function getEntries(grid: Cell[][]) {
  return grid.flat().filter((cell) => cell.type === "entry" && cell.entryActive !== false);
}

export function getActiveExits(grid: Cell[][]) {
  return grid.flat().filter((cell) => cell.type === "exit" && cell.exitActive !== false);
}

export function getCell(grid: Cell[][], x: number, y: number) {
  return inBounds(grid, x, y) ? grid[y][x] : null;
}

export function findSign(signs: DirectionSign[], x: number, y: number) {
  return signs.find((sign) => Math.abs(sign.x - x) <= 1 && Math.abs(sign.y - y) <= 1);
}
