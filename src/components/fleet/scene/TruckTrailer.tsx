"use client";

import { PACKAGES } from "../shared/package.constant";
import { CargoBox } from "./CargoBox";
import { TruckWheel } from "./TruckWheel";

const SIDES = [-1, 1];
const TRAILER_AXLES = [4.8, 6.3, 7.8];
const TRAILER_POSTS = [-4, 10];

export function TruckTrailer() {
  return (
    <group>
      <mesh castShadow position={[3, 0.58, 0]}>
        <boxGeometry args={[13.2, 0.35, 2.6]} />
        <meshStandardMaterial color="#1c1c1f" metalness={0.55} roughness={0.6} />
      </mesh>
      <mesh receiveShadow position={[3, 1, 0]}>
        <boxGeometry args={[14, 0.25, 3.6]} />
        <meshStandardMaterial color="#303034" roughness={0.85} />
      </mesh>
      <mesh castShadow position={[3, 3.25, -1.75]}>
        <boxGeometry args={[14, 4.4, 0.14]} />
        <meshStandardMaterial color="#28282b" roughness={0.78} />
      </mesh>
      <mesh castShadow position={[3, 5.48, 0]}>
        <boxGeometry args={[14, 0.16, 3.6]} />
        <meshStandardMaterial color="#252528" roughness={0.76} />
      </mesh>
      <mesh castShadow position={[-4, 3.25, 0]}>
        <boxGeometry args={[0.16, 4.4, 3.6]} />
        <meshStandardMaterial color="#252528" roughness={0.76} />
      </mesh>
      <mesh castShadow position={[10, 3.25, 0]}>
        <boxGeometry args={[0.16, 4.4, 3.6]} />
        <meshStandardMaterial color="#222225" roughness={0.78} />
      </mesh>

      <mesh position={[3, 1.08, 1.75]}>
        <boxGeometry args={[14, 0.18, 0.16]} />
        <meshStandardMaterial color="#444449" metalness={0.55} />
      </mesh>
      <mesh position={[3, 5.43, 1.75]}>
        <boxGeometry args={[14, 0.18, 0.16]} />
        <meshStandardMaterial color="#3b3b3f" metalness={0.5} />
      </mesh>
      {TRAILER_POSTS.map((post) => (
        <mesh key={post} position={[post, 3.25, 1.75]}>
          <boxGeometry args={[0.18, 4.4, 0.18]} />
          <meshStandardMaterial color="#444449" metalness={0.55} />
        </mesh>
      ))}
      {PACKAGES.map((item) => (
        <CargoBox item={item} key={item.id} />
      ))}

      {SIDES.map((side) => (
        <group key={side}>
          {TRAILER_AXLES.map((axle) => (
            <TruckWheel key={axle} position={[axle, 0, side * 1.75]} />
          ))}
          <mesh position={[-2.7, 0.3, side * 1.15]}>
            <boxGeometry args={[0.18, 1.15, 0.18]} />
            <meshStandardMaterial color="#35353a" metalness={0.65} />
          </mesh>
          <mesh position={[10.1, 1.05, side * 1.28]}>
            <boxGeometry args={[0.08, 0.18, 0.42]} />
            <meshStandardMaterial color="#b77c7c" emissive="#b77c7c" emissiveIntensity={0.35} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
