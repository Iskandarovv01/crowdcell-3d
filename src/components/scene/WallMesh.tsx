import { ThreeEvent } from "@react-three/fiber";
import { useGameStore } from "../../game/gameStore";
import { Cell } from "../../game/types";
import { cellWorld } from "./GameScene";

interface Props {
  cell: Cell;
  width: number;
  height: number;
}

export default function WallMesh({ cell, width, height }: Props) {
  const interactCell = useGameStore((state) => state.interactCell);
  const [x, , z] = cellWorld(cell.x, cell.y, width, height);
  const onClick = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation();
    interactCell(cell.x, cell.y);
  };

  return (
    <mesh position={[x, 0.42, z]} castShadow receiveShadow onClick={onClick}>
      <boxGeometry args={[1, 0.9, 1]} />
      <meshStandardMaterial color="#1f2937" roughness={0.92} metalness={0.12} />
    </mesh>
  );
}
