import { ThreeEvent } from "@react-three/fiber";
import { useGameStore } from "../../game/gameStore";
import { Cell } from "../../game/types";
import { cellWorld } from "./GameScene";

interface Props {
  cell: Cell;
  width: number;
  height: number;
}

export default function EntryGate({ cell, width, height }: Props) {
  const interactCell = useGameStore((state) => state.interactCell);
  const [x, , z] = cellWorld(cell.x, cell.y, width, height);
  const onClick = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation();
    interactCell(cell.x, cell.y);
  };

  return (
    <group position={[x, 0.28, z]} onClick={onClick}>
      <mesh>
        <boxGeometry args={[0.72, 0.56, 0.12]} />
        <meshStandardMaterial color="#0284c7" emissive="#38bdf8" emissiveIntensity={0.65} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.28, 0]}>
        <circleGeometry args={[0.44, 18]} />
        <meshBasicMaterial color="#38bdf8" transparent opacity={0.18} />
      </mesh>
    </group>
  );
}
