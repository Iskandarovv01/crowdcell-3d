import { ThreeEvent } from "@react-three/fiber";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";
import { useGameStore } from "../../game/gameStore";
import { Cell } from "../../game/types";
import { cellWorld } from "./GameScene";

interface Props {
  cell: Cell;
  width: number;
  height: number;
}

export default function ExitGate({ cell, width, height }: Props) {
  const mesh = useRef<THREE.Mesh>(null);
  const interactCell = useGameStore((state) => state.interactCell);
  const [x, , z] = cellWorld(cell.x, cell.y, width, height);
  const onClick = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation();
    interactCell(cell.x, cell.y);
  };

  useFrame(({ clock }) => {
    if (!mesh.current) return;
    const pulse = cell.exitActive ? 0.8 + Math.sin(clock.elapsedTime * 4) * 0.22 : 0.18;
    const material = mesh.current.material as THREE.MeshStandardMaterial;
    material.emissiveIntensity = pulse;
  });

  return (
    <group position={[x, 0.34, z]} onClick={onClick}>
      <mesh ref={mesh}>
        <boxGeometry args={[0.82, 0.72, 0.14]} />
        <meshStandardMaterial color={cell.exitActive ? "#22c55e" : "#7f1d1d"} emissive={cell.exitActive ? "#22c55e" : "#450a0a"} emissiveIntensity={0.8} />
      </mesh>
      <mesh position={[0, -0.36, 0]}>
        <ringGeometry args={[0.34, 0.46, 18]} />
        <meshBasicMaterial color={cell.exitActive ? "#22c55e" : "#ef4444"} transparent opacity={0.55} />
      </mesh>
    </group>
  );
}
