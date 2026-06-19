import { Agent, Cell, HeatLevel } from "./types";

export function updateDensityMap(grid: Cell[][], agents: Agent[]): Cell[][] {
  const next = grid.map((row) => row.map((cell) => ({ ...cell, density: 0, heat: "safe" as HeatLevel, hasAgent: false })));

  for (const agent of agents) {
    if (!agent.reachedExit && next[agent.cellY]?.[agent.cellX]) {
      next[agent.cellY][agent.cellX].hasAgent = true;
    }
  }

  for (const row of next) {
    for (const cell of row) {
      let count = 0;
      for (let y = cell.y - 1; y <= cell.y + 1; y += 1) {
        for (let x = cell.x - 1; x <= cell.x + 1; x += 1) {
          if (next[y]?.[x]?.hasAgent) count += 1;
        }
      }
      cell.density = count / 9;
      cell.heat = cell.density > 0.7 ? "danger" : cell.density > 0.3 ? "medium" : "safe";
    }
  }

  return next;
}

export function countDangerZones(grid: Cell[][]) {
  return grid.flat().filter((cell) => cell.heat === "danger").length;
}
