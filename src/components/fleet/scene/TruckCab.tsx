"use client";

import { Edges } from "@react-three/drei";
import { TruckWheel } from "./TruckWheel";

const SIDES = [-1, 1];
const CAB_AXLES = [-8.8, -5.7, -4.6];
const GRILLE_LEVELS = [0.85, 1.03, 1.21, 1.39, 1.57];

export function TruckCab() {
  return (
    <group>
      <mesh castShadow position={[-7.5, 1.1, 0]}>
        <boxGeometry args={[6.4, 1.55, 3.5]} />
        <meshStandardMaterial color="#29292c" metalness={0.35} roughness={0.72} />
      </mesh>
      <mesh castShadow position={[-7.35, 3.3, 0]}>
        <boxGeometry args={[4.7, 3.6, 3.4]} />
        <meshStandardMaterial color="#2c2c2f" metalness={0.28} roughness={0.7} />
      </mesh>
      <mesh castShadow position={[-5.3, 3.25, 0]}>
        <boxGeometry args={[1.8, 3.7, 3.45]} />
        <meshStandardMaterial color="#242427" metalness={0.3} roughness={0.74} />
      </mesh>
      <mesh castShadow position={[-9.75, 3.1, 0]} rotation={[0, 0, -0.08]}>
        <boxGeometry args={[1.25, 2.9, 3.35]} />
        <meshStandardMaterial color="#29292c" metalness={0.32} roughness={0.7} />
      </mesh>
      <mesh castShadow position={[-7.15, 5.23, 0]}>
        <boxGeometry args={[4.2, 0.42, 3.35]} />
        <meshStandardMaterial color="#252528" roughness={0.75} />
      </mesh>
      <mesh position={[-10.15, 4.76, 0]}>
        <boxGeometry args={[0.55, 0.16, 3.45]} />
        <meshStandardMaterial color="#1d1d20" />
      </mesh>

      <mesh position={[-10.39, 3.84, 0]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[2.75, 1.25]} />
        <meshStandardMaterial color="#111419" metalness={0.7} roughness={0.18} />
      </mesh>
      {SIDES.map((side) => (
        <group key={side}>
          <mesh position={[-7.9, 3.95, side * 1.715]} rotation={[0, side < 0 ? Math.PI : 0, 0]}>
            <planeGeometry args={[2.35, 1.12]} />
            <meshStandardMaterial color="#111419" metalness={0.65} roughness={0.2} />
          </mesh>
          <mesh position={[-5.35, 4.02, side * 1.74]} rotation={[0, side < 0 ? Math.PI : 0, 0]}>
            <planeGeometry args={[0.78, 0.55]} />
            <meshStandardMaterial color="#15181c" metalness={0.6} roughness={0.24} />
          </mesh>
          <mesh position={[-7.3, 2.65, side * 1.73]}>
            <boxGeometry args={[2.25, 2.55, 0.045]} />
            <meshStandardMaterial color="#2a2a2d" roughness={0.74} />
            <Edges color="#414145" threshold={20} />
          </mesh>
          <mesh position={[-6.55, 2.75, side * 1.79]}>
            <boxGeometry args={[0.38, 0.07, 0.07]} />
            <meshStandardMaterial color="#66666b" metalness={0.7} />
          </mesh>
          <mesh position={[-8.95, 3.65, side * 1.93]}>
            <boxGeometry args={[0.08, 0.08, 0.55]} />
            <meshStandardMaterial color="#17171a" />
          </mesh>
          <mesh position={[-8.95, 3.66, side * 2.2]}>
            <boxGeometry args={[0.3, 0.64, 0.18]} />
            <meshStandardMaterial color="#151518" metalness={0.5} />
          </mesh>
          <mesh position={[-6.5, 0.48, side * 1.88]}>
            <boxGeometry args={[1.5, 0.13, 0.4]} />
            <meshStandardMaterial color="#4b4b50" metalness={0.7} />
          </mesh>
          <mesh position={[-6.5, 0.79, side * 1.82]}>
            <boxGeometry args={[1.35, 0.12, 0.32]} />
            <meshStandardMaterial color="#414146" metalness={0.65} />
          </mesh>
          <mesh position={[-6.4, 0.55, side * 1.42]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.43, 0.43, 1.75, 24]} />
            <meshStandardMaterial color="#36363a" metalness={0.75} roughness={0.45} />
          </mesh>
          {CAB_AXLES.map((axle) => (
            <TruckWheel key={axle} position={[axle, 0, side * 1.74]} />
          ))}
        </group>
      ))}

      <mesh position={[-10.84, 1.25, 0]}>
        <boxGeometry args={[0.12, 1.1, 1.85]} />
        <meshStandardMaterial color="#141417" metalness={0.5} />
      </mesh>
      {GRILLE_LEVELS.map((level) => (
        <mesh key={level} position={[-10.92, level, 0]}>
          <boxGeometry args={[0.06, 0.045, 1.68]} />
          <meshStandardMaterial color="#505055" metalness={0.75} />
        </mesh>
      ))}
      <mesh position={[-10.8, 0.42, 0]}>
        <boxGeometry args={[0.35, 0.32, 3.55]} />
        <meshStandardMaterial color="#202023" metalness={0.5} />
      </mesh>
      {SIDES.map((side) => (
        <mesh key={side} position={[-10.92, 1.12, side * 1.27]}>
          <boxGeometry args={[0.09, 0.28, 0.48]} />
          <meshStandardMaterial color="#d9dde2" emissive="#d9dde2" emissiveIntensity={0.55} />
        </mesh>
      ))}
    </group>
  );
}
