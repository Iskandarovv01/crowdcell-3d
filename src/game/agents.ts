import { INF } from "./constants";
import { findSign, getCell, inBounds, isWalkable } from "./grid";
import { calculateEta } from "./prediction";
import { Agent, Cell, DirectionSign } from "./types";
import { cellKey, clamp } from "../utils/math";
import { randomRange } from "../utils/random";

const MOVES = [
  [1, 0],
  [-1, 0],
  [0, 1],
  [0, -1],
] as const;

export function createAgent(index: number, cell: Cell): Agent {
  const id = `Agent_${index.toString().padStart(3, "0")}`;
  return {
    id,
    cellX: cell.x,
    cellY: cell.y,
    targetX: cell.x,
    targetY: cell.y,
    visualX: cell.x,
    visualY: cell.y,
    speed: randomRange(0.82, 1.35),
    baseSpeed: randomRange(0.92, 1.42),
    state: "normal",
    panic: randomRange(4, 18),
    eta: null,
    stuckTime: 0,
    reachedExit: false,
    progress: 1,
  };
}

export function buildOccupiedSet(agents: Agent[], ignoreId?: string) {
  const occupied = new Set<string>();
  for (const agent of agents) {
    if (agent.id === ignoreId || agent.reachedExit) continue;
    occupied.add(cellKey(agent.cellX, agent.cellY));
    if (agent.progress < 1) occupied.add(cellKey(agent.targetX, agent.targetY));
  }
  return occupied;
}

function signBias(signs: DirectionSign[], fromX: number, fromY: number, toX: number, toY: number) {
  const sign = findSign(signs, fromX, fromY);
  if (!sign) return 0;
  if (sign.direction === "east" && toX > fromX) return -1.25;
  if (sign.direction === "west" && toX < fromX) return -1.25;
  if (sign.direction === "south" && toY > fromY) return -1.25;
  if (sign.direction === "north" && toY < fromY) return -1.25;
  return 0;
}

export function chooseNextCell(agent: Agent, grid: Cell[][], agents: Agent[], signs: DirectionSign[]) {
  const occupied = buildOccupiedSet(agents, agent.id);
  const candidates: Cell[] = [];

  for (const [dx, dy] of MOVES) {
    const nx = agent.cellX + dx;
    const ny = agent.cellY + dy;
    if (!inBounds(grid, nx, ny)) continue;
    const cell = grid[ny][nx];
    const isExit = cell.type === "exit" && cell.exitActive !== false;
    if (!isWalkable(cell) || (!isExit && occupied.has(cellKey(nx, ny)))) continue;
    candidates.push(cell);
  }

  if (candidates.length === 0) return null;

  const currentDistance = getCell(grid, agent.cellX, agent.cellY)?.bfsDistance ?? INF;
  const scored = candidates
    .map((cell) => ({
      cell,
      score:
        cell.bfsDistance +
        signBias(signs, agent.cellX, agent.cellY, cell.x, cell.y) +
        cell.density * 1.8 +
        Math.random() * (agent.panic > 70 ? 4 : 0.35),
    }))
    .sort((a, b) => a.score - b.score);

  const best = scored[0]?.cell ?? null;
  if (best && best.bfsDistance <= currentDistance + (agent.panic > 72 ? 2 : 0)) return best;
  return null;
}

export function updateAgentState(agent: Agent, currentCell: Cell | null) {
  const density = currentCell?.density ?? 0;
  const densitySlowdown = clamp(1 - density * 0.74, 0.2, 1);
  const panicBoost = agent.panic > 70 ? 1.28 : agent.panic > 45 ? 1.08 : 1;
  agent.speed = clamp(agent.baseSpeed * densitySlowdown * panicBoost, 0.08, 2.25);

  if (agent.panic > 76) agent.state = "vahimada";
  else if (agent.speed > 1.6) agent.state = "yugurmoqda";
  else if (agent.speed < 0.3 || agent.stuckTime > 2.5) agent.state = "tiqilinchda";
  else if (agent.speed < 0.8) agent.state = "sekin";
  else agent.state = "normal";

  agent.eta = calculateEta(currentCell?.bfsDistance ?? INF, agent.speed, density);
}
