import { create } from "zustand";
import { calculateBfsDistanceMap } from "./bfs";
import { createAgent } from "./agents";
import { updateDensityMap } from "./density";
import { getActiveExits, getCell, getEntries, isWalkable } from "./grid";
import { createGridFromLevel } from "./grid";
import { getLevel, levels } from "./levels";
import { advanceSimulation, recalculateBfs } from "./simulation";
import { Agent, Direction, DirectionSign, GameState, SelectedObject, SettingsState, ToolType } from "./types";
import { cellKey, clamp } from "../utils/math";

export interface RuntimeGameState extends GameState {
  safeAgents: number;
  spawnedAgents: number;
  elapsedTime: number;
  accumulator: number;
  spawnAccumulator: number;
  inflowMultiplier: number;
  slowFlowRemaining: number;
  directionSigns: DirectionSign[];
  selected: SelectedObject;
  settings: SettingsState;
  alerts: string[];
  triggeredEvents: string[];
  failureReason: string;
  fps: number;
  tick: (delta: number) => void;
  setFps: (fps: number) => void;
  setTool: (tool: ToolType) => void;
  startLevel: (levelId: number) => void;
  restartLevel: () => void;
  nextLevel: () => void;
  openLevelSelect: () => void;
  returnToMenu: () => void;
  openSettings: () => void;
  openAbout: () => void;
  togglePause: () => void;
  interactCell: (x: number, y: number) => void;
  selectAgent: (id: string) => void;
  updateSettings: (settings: Partial<SettingsState>) => void;
}

const emptyStats = {
  totalAgents: 0,
  activeAgents: 0,
  safeAgents: 0,
  stuckAgents: 0,
  runningAgents: 0,
  slowAgents: 0,
  averageSpeed: 0,
  densityDangerZones: 0,
  panicLevel: 0,
  dangerLevel: 0,
  score: 0,
  averageEta: null,
};

const defaultSettings: SettingsState = {
  graphicsQuality: "o'rta",
  showFps: true,
  showHeatmap: true,
  sound: false,
  cameraSensitivity: 1,
  showAgentLabels: true,
};

type RuntimeDataState = Omit<
  RuntimeGameState,
  | "tick"
  | "setFps"
  | "setTool"
  | "startLevel"
  | "restartLevel"
  | "nextLevel"
  | "openLevelSelect"
  | "returnToMenu"
  | "openSettings"
  | "openAbout"
  | "togglePause"
  | "interactCell"
  | "selectAgent"
  | "updateSettings"
>;

function createInitialAgents(grid: ReturnType<typeof createGridFromLevel>, maxAgents: number): Agent[] {
  const entries = getEntries(grid);
  const occupied = new Set<string>();
  const agents: Agent[] = [];
  const desired = Math.min(Math.max(entries.length * 3, 5), Math.ceil(maxAgents * 0.16));

  for (let radius = 0; radius <= 4 && agents.length < desired; radius += 1) {
    for (const entry of entries) {
      for (let y = entry.y - radius; y <= entry.y + radius && agents.length < desired; y += 1) {
        for (let x = entry.x - radius; x <= entry.x + radius && agents.length < desired; x += 1) {
          const key = cellKey(x, y);
          const cell = getCell(grid, x, y);
          if (!cell || occupied.has(key) || !isWalkable(cell) || cell.type === "exit") continue;
          occupied.add(key);
          agents.push(createAgent(agents.length + 1, cell));
        }
      }
    }
  }

  return agents;
}

function createLevelState(levelId: number, settings = defaultSettings): RuntimeDataState {
  const level = getLevel(levelId);
  const baseGrid = calculateBfsDistanceMap(createGridFromLevel(level));
  const agents = createInitialAgents(baseGrid, level.maxAgents);
  const grid = updateDensityMap(baseGrid, agents);
  return {
    currentLevel: level.id,
    grid,
    agents,
    score: 0,
    dangerLevel: 0,
    panicLevel: 0,
    selectedTool: "select",
    paused: false,
    gameStatus: "playing",
    stats: emptyStats,
    safeAgents: 0,
    spawnedAgents: agents.length,
    elapsedTime: 0,
    accumulator: 0,
    spawnAccumulator: 0,
    inflowMultiplier: 1,
    slowFlowRemaining: 0,
    directionSigns: [],
    selected: { kind: "none" },
    settings,
    alerts: ["Level boshlandi. Oqimni kuzating."],
    triggeredEvents: [],
    failureReason: "",
    fps: 60,
  };
}

const initialState = createLevelState(1);

export const useGameStore = create<RuntimeGameState>((set, get) => ({
  ...initialState,
  gameStatus: "menu",
  paused: true,

  tick: (delta) => set((state) => advanceSimulation(state, delta)),
  setFps: (fps) => set({ fps }),

  setTool: (tool) =>
    set((state) => {
      if (tool === "heatmap") return { selectedTool: tool, settings: { ...state.settings, showHeatmap: true } };
      if (tool === "bfs_view") return { selectedTool: tool };
      return { selectedTool: tool };
    }),

  startLevel: (levelId) => set((state) => createLevelState(levelId, state.settings)),

  restartLevel: () => {
    const state = get();
    set(createLevelState(state.currentLevel, state.settings));
  },

  nextLevel: () => {
    const state = get();
    const next = levels.find((level) => level.id > state.currentLevel)?.id ?? 1;
    set(createLevelState(next, state.settings));
  },

  openLevelSelect: () => set({ gameStatus: "level_select", paused: true }),
  returnToMenu: () => set({ gameStatus: "menu", paused: true }),
  openSettings: () => set({ gameStatus: "settings", paused: true }),
  openAbout: () => set({ gameStatus: "about", paused: true }),

  togglePause: () =>
    set((state) => {
      if (state.gameStatus === "playing") return { gameStatus: "paused", paused: true };
      if (state.gameStatus === "paused") return { gameStatus: "playing", paused: false };
      return {};
    }),

  interactCell: (x, y) =>
    set((state) => {
      if (!["playing", "paused"].includes(state.gameStatus)) return {};
      const grid = state.grid.map((row) => row.map((cell) => ({ ...cell })));
      const cell = getCell(grid, x, y);
      if (!cell) return {};

      if (state.selectedTool === "select") {
        return { selected: cell.type === "exit" ? { kind: "exit", x, y } : { kind: "cell", x, y } };
      }

      if (state.selectedTool === "barrier" && cell.type === "empty") {
        cell.type = "barrier";
        return recalculateBfs({ ...state, grid, alerts: ["To'siq qo'yildi. BFS qayta hisoblandi.", ...state.alerts].slice(0, 7) });
      }

      if (state.selectedTool === "remove" && cell.type === "barrier") {
        cell.type = "empty";
        return recalculateBfs({ ...state, grid, alerts: ["To'siq olib tashlandi.", ...state.alerts].slice(0, 7) });
      }

      if (state.selectedTool === "exit_open" && cell.type === "exit") {
        cell.exitActive = true;
        return recalculateBfs({ ...state, grid, alerts: ["Chiqish ochildi.", ...state.alerts].slice(0, 7) });
      }

      if (state.selectedTool === "exit_close" && cell.type === "exit") {
        cell.exitActive = false;
        const nextState = recalculateBfs({ ...state, grid, alerts: ["Chiqish yopildi.", ...state.alerts].slice(0, 7) });
        if (getActiveExits(nextState.grid).length === 0) nextState.alerts = ["Faol chiqish yo'q!", ...nextState.alerts].slice(0, 7);
        return nextState;
      }

      if (state.selectedTool === "direction" && cell.type !== "wall") {
        const directions: Direction[] = ["east", "south", "west", "north"];
        const existing = state.directionSigns.find((sign) => sign.x === x && sign.y === y);
        const direction = existing ? directions[(directions.indexOf(existing.direction) + 1) % directions.length] : "east";
        const rest = state.directionSigns.filter((sign) => sign.x !== x || sign.y !== y);
        const sign: DirectionSign = { id: `sign-${x}-${y}`, x, y, direction };
        return { directionSigns: [...rest, sign], alerts: ["Yo'naltirish belgisi yangilandi.", ...state.alerts].slice(0, 7) };
      }

      return { selected: { kind: "cell", x, y } };
    }),

  selectAgent: (id) => set({ selected: { kind: "agent", id } }),

  updateSettings: (settings) =>
    set((state) => ({
      settings: {
        ...state.settings,
        ...settings,
        cameraSensitivity: settings.cameraSensitivity ? clamp(settings.cameraSensitivity, 0.5, 2) : state.settings.cameraSensitivity,
      },
    })),
}));

export function useGlobalToolAction(tool: ToolType) {
  const state = useGameStore.getState();
  if (tool === "slow_flow") {
    useGameStore.setState({
      slowFlowRemaining: 12,
      alerts: ["Kirish oqimi vaqtincha sekinlashtirildi.", ...state.alerts].slice(0, 7),
    });
  }
  if (tool === "announcement") {
    useGameStore.setState({
      agents: state.agents.map((agent) => ({ ...agent, panic: clamp(agent.panic - 22, 0, 100) })),
      panicLevel: clamp(state.panicLevel - 18, 0, 100),
      alerts: ["Ogohlantirish e'loni berildi. Panic pasaydi.", ...state.alerts].slice(0, 7),
    });
  }
}
