import { ThreeEvent } from "@react-three/fiber";
import { useGameStore } from "../../game/gameStore";
import { Cell } from "../../game/types";
import { cellWorld } from "./GameScene";

interface Props {
  cell: Cell;
  width: number;
  height: number;
}

export default function BarrierMesh({ cell, width, height }: Props) {
  const interactCell = useGameStore((state) => state.interactCell);
  const [x, , z] = cellWorld(cell.x, cell.y, width, height);
  const onClick = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation();
    interactCell(cell.x, cell.y);
  };

  return (
    <mesh position={[x, 0.26, z]} castShadow receiveShadow onClick={onClick}>
      <boxGeometry args={[0.86, 0.52, 0.86]} />
      <meshStandardMaterial color="#f59e0b" emissive="#78350f" emissiveIntensity={0.35} roughness={0.8} />
    </mesh>
  );
}
