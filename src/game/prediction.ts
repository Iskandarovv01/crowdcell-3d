import { INF } from "./constants";
import { Cell } from "./types";

export function calculateEta(distance: number, speed: number, density: number) {
  if (distance >= INF || speed < 0.1) return null;
  return (distance / speed) * (1 + density * 2);
}

export function fillPrediction(maxAgents: number, currentAgents: number, inflowRate: number) {
  if (inflowRate <= 0) return null;
  return Math.max(0, (maxAgents - currentAgents) / inflowRate);
}

export function describeDistance(cell?: Cell | null) {
  if (!cell || cell.bfsDistance >= INF) return "Yo'l topilmadi";
  return `${cell.bfsDistance} m`;
}
