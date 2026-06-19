import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import AgentMesh from "./AgentMesh";
import BarrierMesh from "./BarrierMesh";
import CameraController from "./CameraController";
import DirectionSign from "./DirectionSign";
import EntryGate from "./EntryGate";
import ExitGate from "./ExitGate";
import FloorGrid from "./FloorGrid";
import HeatmapOverlay from "./HeatmapOverlay";
import WallMesh from "./WallMesh";
import { useGameStore } from "../../game/gameStore";
import { FpsCounter } from "../../utils/fps";

function SceneContent() {
  const grid = useGameStore((state) => state.grid);
  const agents = useGameStore((state) => state.agents);
  const directionSigns = useGameStore((state) => state.directionSigns);
  const selectedTool = useGameStore((state) => state.selectedTool);
  const settings = useGameStore((state) => state.settings);
  const tick = useGameStore((state) => state.tick);
  const setFps = useGameStore((state) => state.setFps);
  const fpsCounter = useRef(new FpsCounter());
  const width = grid[0]?.length ?? 1;
  const height = grid.length || 1;

  const cells = useMemo(() => grid.flat(), [grid]);
  const walls = cells.filter((cell) => cell.type === "wall");
  const barriers = cells.filter((cell) => cell.type === "barrier");
  const exits = cells.filter((cell) => cell.type === "exit");
  const entries = cells.filter((cell) => cell.type === "entry");

  useFrame((_, delta) => {
    tick(delta);
    setFps(fpsCounter.current.update(delta));
  });

  return (
    <>
      <color attach="background" args={["#0B1120"]} />
      <fog attach="fog" args={["#0B1120", 14, 42]} />
      <ambientLight intensity={0.7} />
      <directionalLight
        position={[8, 14, 8]}
        intensity={settings.graphicsQuality === "past" ? 1.2 : 1.7}
        castShadow={settings.graphicsQuality !== "past"}
      />
      <group>
        <FloorGrid grid={grid} width={width} height={height} showBfs={selectedTool === "bfs_view"} />
        {(settings.showHeatmap || selectedTool === "heatmap") && <HeatmapOverlay grid={grid} width={width} height={height} />}
        {walls.map((cell) => (
          <WallMesh key={`wall-${cell.x}-${cell.y}`} cell={cell} width={width} height={height} />
        ))}
        {barriers.map((cell) => (
          <BarrierMesh key={`barrier-${cell.x}-${cell.y}`} cell={cell} width={width} height={height} />
        ))}
        {exits.map((cell) => (
          <ExitGate key={`exit-${cell.x}-${cell.y}`} cell={cell} width={width} height={height} />
        ))}
        {entries.map((cell) => (
          <EntryGate key={`entry-${cell.x}-${cell.y}`} cell={cell} width={width} height={height} />
        ))}
        {directionSigns.map((sign) => (
          <DirectionSign key={sign.id} sign={sign} width={width} height={height} />
        ))}
        {agents.map((agent) => (
          <AgentMesh key={agent.id} agent={agent} width={width} height={height} />
        ))}
      </group>
      <gridHelper args={[Math.max(width, height) + 4, Math.max(width, height) + 4, "#334155", "#1e293b"]} position={[0, -0.02, 0]} />
      <CameraController width={width} height={height} />
    </>
  );
}

export function cellWorld(x: number, y: number, width: number, height: number): [number, number, number] {
  return [x - width / 2 + 0.5, 0, y - height / 2 + 0.5];
}

export default function GameScene() {
  const settings = useGameStore((state) => state.settings);
  const shadows = settings.graphicsQuality === "yuqori";

  return (
    <Canvas
      className="scene-canvas"
      shadows={shadows}
      camera={{ position: [8, 12, 12], fov: 48, near: 0.1, far: 100 }}
      gl={{ antialias: settings.graphicsQuality !== "past", toneMapping: THREE.ACESFilmicToneMapping }}
    >
      <SceneContent />
    </Canvas>
  );
}
