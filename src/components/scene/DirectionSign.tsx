import { DirectionSign as DirectionSignType } from "../../game/types";
import { cellWorld } from "./GameScene";

interface Props {
  sign: DirectionSignType;
  width: number;
  height: number;
}

const rotationMap: Record<DirectionSignType["direction"], number> = {
  east: -Math.PI / 2,
  west: Math.PI / 2,
  north: Math.PI,
  south: 0,
};

export default function DirectionSign({ sign, width, height }: Props) {
  const [x, , z] = cellWorld(sign.x, sign.y, width, height);
  return (
    <group position={[x, 0.1, z]} rotation={[0, rotationMap[sign.direction], 0]}>
      <mesh position={[0, 0.18, 0]}>
        <coneGeometry args={[0.28, 0.58, 3]} />
        <meshStandardMaterial color="#38bdf8" emissive="#0e7490" emissiveIntensity={0.55} />
      </mesh>
      <mesh position={[0, -0.07, 0]}>
        <cylinderGeometry args={[0.04, 0.04, 0.35, 8]} />
        <meshStandardMaterial color="#e0f2fe" />
      </mesh>
    </group>
  );
}
