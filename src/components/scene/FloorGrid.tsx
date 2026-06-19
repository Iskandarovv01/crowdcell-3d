import { ThreeEvent } from "@react-three/fiber";
import { INF } from "../../game/constants";
import { useGameStore } from "../../game/gameStore";
import { Cell } from "../../game/types";
import { cellWorld } from "./GameScene";

interface Props {
  grid: Cell[][];
  width: number;
  height: number;
  showBfs: boolean;
}

function bfsColor(cell: Cell) {
  if (cell.bfsDistance >= INF) return "#7f1d1d";
  if (cell.bfsDistance < 6) return "#0e7490";
  if (cell.bfsDistance < 14) return "#1d4ed8";
  return "#312e81";
}

export default function FloorGrid({ grid, width, height, showBfs }: Props) {
  const interactCell = useGameStore((state) => state.interactCell);
  const selected = useGameStore((state) => state.selected);

  return (
    <>
      {grid.flat().map((cell) => {
        const [x, y, z] = cellWorld(cell.x, cell.y, width, height);
        const selectedCell = (selected.kind === "cell" || selected.kind === "exit") && selected.x === cell.x && selected.y === cell.y;
        const color = selectedCell ? "#38BDF8" : showBfs ? bfsColor(cell) : cell.type === "entry" ? "#0f766e" : cell.type === "exit" ? "#14532d" : "#111827";
        const onClick = (event: ThreeEvent<MouseEvent>) => {
          event.stopPropagation();
          interactCell(cell.x, cell.y);
        };
        return (
          <mesh key={`floor-${cell.x}-${cell.y}`} position={[x, y - 0.04, z]} receiveShadow onClick={onClick}>
            <boxGeometry args={[0.96, 0.04, 0.96]} />
            <meshStandardMaterial color={color} roughness={0.86} metalness={0.08} />
          </mesh>
        );
      })}
    </>
  );
}
