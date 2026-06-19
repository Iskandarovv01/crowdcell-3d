import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { useGameStore } from "../../game/gameStore";

interface Props {
  width: number;
  height: number;
}

export default function CameraController({ width, height }: Props) {
  const { camera, gl } = useThree();
  const sensitivity = useGameStore((state) => state.settings.cameraSensitivity);
  const keys = useRef(new Set<string>());
  const target = useRef(new THREE.Vector3(0, 0, 0));
  const yaw = useRef(Math.PI / 4);
  const zoom = useRef(Math.max(width, height) * 1.05);
  const drag = useRef({ active: false, lastX: 0 });

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => keys.current.add(event.code);
    const onKeyUp = (event: KeyboardEvent) => keys.current.delete(event.code);
    const onWheel = (event: WheelEvent) => {
      zoom.current = THREE.MathUtils.clamp(zoom.current + event.deltaY * 0.012, 7, 30);
    };
    const onPointerDown = (event: PointerEvent) => {
      if (event.button !== 1 && event.button !== 2) return;
      drag.current = { active: true, lastX: event.clientX };
      gl.domElement.setPointerCapture(event.pointerId);
    };
    const onPointerMove = (event: PointerEvent) => {
      if (!drag.current.active) return;
      const dx = event.clientX - drag.current.lastX;
      drag.current.lastX = event.clientX;
      yaw.current -= dx * 0.006 * sensitivity;
    };
    const onPointerUp = (event: PointerEvent) => {
      drag.current.active = false;
      if (gl.domElement.hasPointerCapture(event.pointerId)) {
        gl.domElement.releasePointerCapture(event.pointerId);
      }
    };
    const onContextMenu = (event: MouseEvent) => event.preventDefault();

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    gl.domElement.addEventListener("wheel", onWheel, { passive: true });
    gl.domElement.addEventListener("pointerdown", onPointerDown);
    gl.domElement.addEventListener("pointermove", onPointerMove);
    gl.domElement.addEventListener("pointerup", onPointerUp);
    gl.domElement.addEventListener("pointercancel", onPointerUp);
    gl.domElement.addEventListener("contextmenu", onContextMenu);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      gl.domElement.removeEventListener("wheel", onWheel);
      gl.domElement.removeEventListener("pointerdown", onPointerDown);
      gl.domElement.removeEventListener("pointermove", onPointerMove);
      gl.domElement.removeEventListener("pointerup", onPointerUp);
      gl.domElement.removeEventListener("pointercancel", onPointerUp);
      gl.domElement.removeEventListener("contextmenu", onContextMenu);
    };
  }, [gl.domElement, sensitivity]);

  useFrame((_, delta) => {
    const move = delta * 8 * sensitivity;
    const forward = new THREE.Vector3(Math.sin(yaw.current), 0, Math.cos(yaw.current));
    const right = new THREE.Vector3(Math.cos(yaw.current), 0, -Math.sin(yaw.current));

    if (keys.current.has("KeyW") || keys.current.has("ArrowUp")) target.current.addScaledVector(forward, -move);
    if (keys.current.has("KeyS") || keys.current.has("ArrowDown")) target.current.addScaledVector(forward, move);
    if (keys.current.has("KeyA") || keys.current.has("ArrowLeft")) target.current.addScaledVector(right, -move);
    if (keys.current.has("KeyD") || keys.current.has("ArrowRight")) target.current.addScaledVector(right, move);
    if (keys.current.has("KeyQ")) yaw.current -= delta * 1.8 * sensitivity;
    if (keys.current.has("KeyE")) yaw.current += delta * 1.8 * sensitivity;

    target.current.x = THREE.MathUtils.clamp(target.current.x, -width / 2, width / 2);
    target.current.z = THREE.MathUtils.clamp(target.current.z, -height / 2, height / 2);

    const distance = zoom.current;
    const desired = new THREE.Vector3(
      target.current.x + Math.sin(yaw.current) * distance,
      distance * 0.72,
      target.current.z + Math.cos(yaw.current) * distance,
    );
    camera.position.lerp(desired, 0.12);
    camera.lookAt(target.current);
  });

  return null;
}
