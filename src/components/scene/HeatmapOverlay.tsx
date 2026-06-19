import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";
import { Cell } from "../../game/types";
import { cellWorld } from "./GameScene";

interface Props {
  grid: Cell[][];
  width: number;
  height: number;
}

function heatColor(heat: Cell["heat"]) {
  if (heat === "danger") return "#EF4444";
  if (heat === "medium") return "#FACC15";
  return "#22C55E";
}

function HeatTile({ cell, width, height }: { cell: Cell; width: number; height: number }) {
  const material = useRef<THREE.MeshBasicMaterial>(null);
  const [x, , z] = cellWorld(cell.x, cell.y, width, height);
  useFrame(({ clock }) => {
    if (!material.current) return;
    material.current.opacity = cell.heat === "danger" ? 0.32 + Math.sin(clock.elapsedTime * 5) * 0.12 : cell.heat === "medium" ? 0.22 : 0.1;
  });
  if (cell.type === "wall") return null;
  return (
    <mesh position={[x, 0.012, z]} rotation={[-Math.PI / 2, 0, 0]} raycast={() => undefined}>
      <planeGeometry args={[0.92, 0.92]} />
      <meshBasicMaterial ref={material} color={heatColor(cell.heat)} transparent depthWrite={false} opacity={0.18} />
    </mesh>
  );
}

export default function HeatmapOverlay({ grid, width, height }: Props) {
  return (
    <>
      {grid.flat().map((cell) => (
        <HeatTile key={`heat-${cell.x}-${cell.y}`} cell={cell} width={width} height={height} />
      ))}
    </>
  );
}
