import { ToolType } from "./types";

export const CELL_SIZE = 1;
export const SIM_STEP = 1 / 12;
export const MAX_FRAME_DELTA = 0.08;
export const INF = 1_000_000;

export const COLORS = {
  background: "#0B1120",
  panel: "#111827",
  card: "#1F2937",
  accent: "#38BDF8",
  safe: "#22C55E",
  warning: "#FACC15",
  danger: "#EF4444",
  text: "#F9FAFB",
  muted: "#9CA3AF",
  border: "#334155",
};

export const TOOL_LABELS: Record<ToolType, string> = {
  select: "Tanlash",
  direction: "Yo'naltirish",
  barrier: "To'siq qo'yish",
  remove: "Olib tashlash",
  exit_open: "Chiqishni ochish",
  exit_close: "Chiqishni yopish",
  slow_flow: "Oqimni sekinlatish",
  announcement: "Ogohlantirish",
  bfs_view: "BFS xarita",
  heatmap: "Zichlik xaritasi",
};

export const TOOL_ORDER: ToolType[] = [
  "select",
  "direction",
  "barrier",
  "remove",
  "exit_open",
  "exit_close",
  "slow_flow",
  "announcement",
  "bfs_view",
  "heatmap",
];
