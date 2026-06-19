import { Html } from "@react-three/drei";
import { ThreeEvent, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";
import { Agent } from "../../game/types";
import { useGameStore } from "../../game/gameStore";
import { cellWorld } from "./GameScene";

interface Props {
  agent: Agent;
  width: number;
  height: number;
}

function colorForState(state: Agent["state"]) {
  if (state === "vahimada") return "#ef4444";
  if (state === "yugurmoqda") return "#f97316";
  if (state === "tiqilinchda") return "#facc15";
  if (state === "sekin") return "#38bdf8";
  return "#22c55e";
}

export default function AgentMesh({ agent, width, height }: Props) {
  const group = useRef<THREE.Group>(null);
  const selectAgent = useGameStore((state) => state.selectAgent);
  const selected = useGameStore((state) => state.selected);
  const showLabels = useGameStore((state) => state.settings.showAgentLabels);
  const [x, , z] = cellWorld(agent.visualX, agent.visualY, width, height);
  const isSelected = selected.kind === "agent" && selected.id === agent.id;

  useFrame(({ clock }) => {
    if (!group.current) return;
    const bobSpeed = agent.state === "yugurmoqda" || agent.state === "vahimada" ? 10 : agent.state === "sekin" ? 4 : 6;
    group.current.position.y = 0.18 + Math.sin(clock.elapsedTime * bobSpeed + agent.cellX) * 0.035;
    group.current.rotation.y = Math.atan2(agent.targetX - agent.cellX, agent.targetY - agent.cellY);
  });

  const onClick = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation();
    selectAgent(agent.id);
  };

  return (
    <group ref={group} position={[x, 0.18, z]} onClick={onClick}>
      <mesh castShadow>
        <cylinderGeometry args={[0.16, 0.2, 0.42, 8]} />
        <meshStandardMaterial color={colorForState(agent.state)} emissive={isSelected ? "#38bdf8" : "#000000"} emissiveIntensity={isSelected ? 0.7 : 0.12} />
      </mesh>
      <mesh position={[0, 0.32, 0]} castShadow>
        <sphereGeometry args={[0.16, 10, 8]} />
        <meshStandardMaterial color={colorForState(agent.state)} />
      </mesh>
      {showLabels && isSelected && (
        <Html position={[0, 0.75, 0]} center>
          <span style={{ color: "#F9FAFB", background: "rgba(15,23,42,.82)", border: "1px solid #334155", borderRadius: 6, padding: "2px 6px", fontSize: 11 }}>
            {agent.id}
          </span>
        </Html>
      )}
    </group>
  );
}
