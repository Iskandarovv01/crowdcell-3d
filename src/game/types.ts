export type CellType = "empty" | "wall" | "exit" | "entry" | "barrier";
export type HeatLevel = "safe" | "medium" | "danger";
export type AgentState = "normal" | "sekin" | "yugurmoqda" | "tiqilinchda" | "vahimada" | "chiqdi";
export type Difficulty = "oson" | "o'rta" | "qiyin" | "final";

export type ToolType =
  | "select"
  | "direction"
  | "barrier"
  | "remove"
  | "exit_open"
  | "exit_close"
  | "slow_flow"
  | "announcement"
  | "bfs_view"
  | "heatmap";

export type GameStatus = "menu" | "level_select" | "settings" | "about" | "playing" | "paused" | "victory" | "failure";
export type Direction = "north" | "south" | "east" | "west";

export interface Agent {
  id: string;
  cellX: number;
  cellY: number;
  targetX: number;
  targetY: number;
  visualX: number;
  visualY: number;
  speed: number;
  baseSpeed: number;
  state: AgentState;
  panic: number;
  eta: number | null;
  stuckTime: number;
  reachedExit: boolean;
  progress: number;
}

export interface Cell {
  x: number;
  y: number;
  type: CellType;
  density: number;
  bfsDistance: number;
  hasAgent: boolean;
  heat: HeatLevel;
  exitActive?: boolean;
  entryActive?: boolean;
}

export interface DirectionSign {
  id: string;
  x: number;
  y: number;
  direction: Direction;
}

export interface LevelEvent {
  id: string;
  time: number;
  message: string;
  inflowMultiplier?: number;
  panicDelta?: number;
  dangerDelta?: number;
}

export interface Level {
  id: number;
  name: string;
  location: string;
  story: string;
  objective: string;
  grid: string[];
  maxAgents: number;
  inflowRate: number;
  targetSafePercent: number;
  dangerLimit: number;
  panicLimit: number;
  specialMechanic: string;
  difficulty: Difficulty;
  events: LevelEvent[];
}

export interface GameStats {
  totalAgents: number;
  activeAgents: number;
  safeAgents: number;
  stuckAgents: number;
  runningAgents: number;
  slowAgents: number;
  averageSpeed: number;
  densityDangerZones: number;
  panicLevel: number;
  dangerLevel: number;
  score: number;
  averageEta: number | null;
}

export interface SettingsState {
  graphicsQuality: "past" | "o'rta" | "yuqori";
  showFps: boolean;
  showHeatmap: boolean;
  sound: boolean;
  cameraSensitivity: number;
  showAgentLabels: boolean;
}

export type SelectedObject =
  | { kind: "none" }
  | { kind: "agent"; id: string }
  | { kind: "cell"; x: number; y: number }
  | { kind: "exit"; x: number; y: number };

export interface GameState {
  currentLevel: number;
  grid: Cell[][];
  agents: Agent[];
  score: number;
  dangerLevel: number;
  panicLevel: number;
  selectedTool: ToolType;
  paused: boolean;
  gameStatus: GameStatus;
  stats: GameStats;
}
