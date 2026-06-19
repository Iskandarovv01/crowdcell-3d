import { MAX_FRAME_DELTA, SIM_STEP } from "./constants";
import { createAgent, chooseNextCell, updateAgentState } from "./agents";
import { calculateBfsDistanceMap } from "./bfs";
import { countDangerZones, updateDensityMap } from "./density";
import { getDueEvents } from "./events";
import { getActiveExits, getCell, getEntries } from "./grid";
import { getLevel } from "./levels";
import { calculateScore } from "./scoring";
import type { RuntimeGameState } from "./gameStore";
import { clamp, lerp } from "../utils/math";
import { pickOne } from "../utils/random";

function updateStats(state: RuntimeGameState): RuntimeGameState {
  const activeAgents = state.agents.filter((agent) => !agent.reachedExit);
  const totalSpeed = activeAgents.reduce((sum, agent) => sum + agent.speed, 0);
  const etas = activeAgents.map((agent) => agent.eta).filter((eta): eta is number => typeof eta === "number");
  const densityDangerZones = countDangerZones(state.grid);
  const stuckAgents = activeAgents.filter((agent) => agent.state === "tiqilinchda" || agent.stuckTime > 2).length;
  const runningAgents = activeAgents.filter((agent) => agent.state === "yugurmoqda" || agent.state === "vahimada").length;
  const slowAgents = activeAgents.filter((agent) => agent.state === "sekin" || agent.state === "tiqilinchda").length;
  const dangerFromDensity = clamp(densityDangerZones * 5 + stuckAgents * 3, 0, 100);
  const panicFromAgents = activeAgents.length
    ? activeAgents.reduce((sum, agent) => sum + agent.panic, 0) / activeAgents.length
    : Math.max(0, state.panicLevel - 0.35);

  const stats = {
    totalAgents: state.spawnedAgents,
    activeAgents: activeAgents.length,
    safeAgents: state.safeAgents,
    stuckAgents,
    runningAgents,
    slowAgents,
    averageSpeed: activeAgents.length ? totalSpeed / activeAgents.length : 0,
    densityDangerZones,
    panicLevel: clamp(panicFromAgents, 0, 100),
    dangerLevel: clamp(dangerFromDensity, 0, 100),
    score: state.score,
    averageEta: etas.length ? etas.reduce((sum, eta) => sum + eta, 0) / etas.length : null,
  };

  const score = calculateScore(stats);
  return {
    ...state,
    stats: { ...stats, score },
    score,
    dangerLevel: stats.dangerLevel,
    panicLevel: stats.panicLevel,
  };
}

function appendAlert(state: RuntimeGameState, message: string): RuntimeGameState {
  if (state.alerts[0] === message) return state;
  return { ...state, alerts: [message, ...state.alerts].slice(0, 7) };
}

function runFixedStep(input: RuntimeGameState, delta: number): RuntimeGameState {
  let state = { ...input, elapsedTime: input.elapsedTime + delta };
  const level = getLevel(state.currentLevel);
  let grid = state.grid;
  let agents = state.agents.map((agent) => ({ ...agent }));
  let safeAgents = state.safeAgents;
  let spawnedAgents = state.spawnedAgents;
  let spawnAccumulator = state.spawnAccumulator;
  let slowFlowRemaining = Math.max(0, state.slowFlowRemaining - delta);
  let inflowMultiplier = state.inflowMultiplier;
  let triggeredEvents = [...state.triggeredEvents];

  const dueEvents = getDueEvents(level.events, state.elapsedTime, triggeredEvents);
  for (const due of dueEvents) {
    triggeredEvents.push(due.id);
    inflowMultiplier = Math.max(inflowMultiplier, due.inflowMultiplier ?? 1);
    state = appendAlert(state, due.message);
    agents = agents.map((agent) => ({ ...agent, panic: clamp(agent.panic + (due.panicDelta ?? 0), 0, 100) }));
  }

  const entries = getEntries(grid);
  const flowRate = level.inflowRate * inflowMultiplier * (slowFlowRemaining > 0 ? 0.34 : 1);
  spawnAccumulator += flowRate * delta;
  while (spawnAccumulator >= 1 && spawnedAgents < level.maxAgents && entries.length > 0) {
    const currentActiveAgents = agents.filter((agent) => !agent.reachedExit).length;
    if (currentActiveAgents >= level.maxAgents) break;
    const freeEntries = entries.filter((entry) => !agents.some((agent) => !agent.reachedExit && agent.cellX === entry.x && agent.cellY === entry.y));
    if (freeEntries.length === 0) break;
    spawnedAgents += 1;
    agents.push(createAgent(spawnedAgents, pickOne(freeEntries)));
    spawnAccumulator -= 1;
  }

  const nextAgents = [];
  for (const agent of agents) {
    if (agent.reachedExit) continue;
    const currentCell = getCell(grid, agent.cellX, agent.cellY);
    if (agent.progress < 1) {
      const travel = Math.max(0.1, agent.speed) * delta;
      const progress = Math.min(1, agent.progress + travel);
      agent.visualX = lerp(agent.cellX, agent.targetX, progress);
      agent.visualY = lerp(agent.cellY, agent.targetY, progress);
      agent.progress = progress;
      if (progress >= 1) {
        agent.cellX = agent.targetX;
        agent.cellY = agent.targetY;
        agent.visualX = agent.cellX;
        agent.visualY = agent.cellY;
        const arrivedCell = getCell(grid, agent.cellX, agent.cellY);
        if (arrivedCell?.type === "exit" && arrivedCell.exitActive !== false) {
          agent.reachedExit = true;
          agent.state = "chiqdi";
          safeAgents += 1;
          continue;
        }
      }
      updateAgentState(agent, currentCell);
      nextAgents.push(agent);
      continue;
    }

    const nextCell = chooseNextCell(agent, grid, agents, state.directionSigns);
    if (nextCell) {
      agent.targetX = nextCell.x;
      agent.targetY = nextCell.y;
      agent.progress = 0;
      agent.stuckTime = 0;
    } else {
      agent.stuckTime += delta;
      if (agent.stuckTime > 1.2) agent.panic = clamp(agent.panic + delta * 5.5, 0, 100);
    }
    updateAgentState(agent, currentCell);
    nextAgents.push(agent);
  }

  grid = updateDensityMap(grid, nextAgents);
  state = {
    ...state,
    grid,
    agents: nextAgents,
    safeAgents,
    spawnedAgents,
    spawnAccumulator,
    slowFlowRemaining,
    inflowMultiplier: Math.max(1, inflowMultiplier - delta * 0.01),
    triggeredEvents,
  };

  state = updateStats(state);

  if (getActiveExits(state.grid).length === 0) state = appendAlert(state, "Faol chiqish yo'q!");
  if (state.stats.densityDangerZones > 2) state = appendAlert(state, "Zichlik oshmoqda!");
  if (state.stats.stuckAgents > Math.max(4, level.maxAgents * 0.12)) state = appendAlert(state, "Tiqilinch kuchaydi!");
  if (state.stats.panicLevel > 62) state = appendAlert(state, "Panic darajasi oshmoqda!");
  if (state.stats.averageSpeed > 0 && state.stats.averageSpeed < 0.55) state = appendAlert(state, "Oqim sekinlashdi!");
  if (state.stats.runningAgents > Math.max(5, state.stats.activeAgents * 0.28)) state = appendAlert(state, "Yugurayotgan agentlar ko'paydi!");

  const targetSafe = Math.ceil((level.maxAgents * level.targetSafePercent) / 100);
  if (safeAgents >= targetSafe && state.dangerLevel < level.dangerLimit && state.panicLevel < level.panicLimit) {
    state = { ...state, gameStatus: "victory", paused: true };
  }

  const tooManyStuck = state.stats.stuckAgents > Math.max(10, level.maxAgents * 0.32);
  if (state.dangerLevel >= 100 || state.panicLevel >= 100 || tooManyStuck) {
    state = {
      ...state,
      failureReason:
        state.panicLevel >= 100
          ? "Panic 100% ga yetdi"
          : tooManyStuck
            ? "Juda ko'p agent tiqilinchda qoldi"
            : "Tiqilinch juda kuchaydi",
      gameStatus: "failure",
      paused: true,
    };
  }

  return state;
}

export function advanceSimulation(input: RuntimeGameState, frameDelta: number): RuntimeGameState {
  if (input.paused || input.gameStatus !== "playing") return input;
  let state = { ...input, accumulator: input.accumulator + Math.min(frameDelta, MAX_FRAME_DELTA) };
  while (state.accumulator >= SIM_STEP) {
    state = runFixedStep({ ...state, accumulator: state.accumulator - SIM_STEP }, SIM_STEP);
    if (state.gameStatus !== "playing") break;
  }
  return state;
}

export function recalculateBfs(state: RuntimeGameState): RuntimeGameState {
  return { ...state, grid: updateDensityMap(calculateBfsDistanceMap(state.grid), state.agents) };
}
