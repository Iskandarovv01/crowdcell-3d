import { clamp } from "../utils/math";
import { GameStats } from "./types";

export function calculateScore(stats: GameStats) {
  const safeBonus = stats.safeAgents * 18;
  const speedBonus = stats.averageSpeed * 120;
  const pressurePenalty = stats.densityDangerZones * 18 + stats.stuckAgents * 12 + stats.panicLevel * 2 + stats.dangerLevel * 1.5;
  return Math.round(clamp(safeBonus + speedBonus - pressurePenalty, 0, 99999));
}

export function gradeFromScore(score: number) {
  if (score >= 1100) return "A - A'lo";
  if (score >= 760) return "B - Yaxshi";
  if (score >= 420) return "C - Qoniqarli";
  return "D - Xavfli boshqaruv";
}
