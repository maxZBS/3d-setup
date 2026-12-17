"use client";

import { Edges, Html } from "@react-three/drei";
import { cn } from "@/components/room/shared/cn.util";
import { PRIORITY_STYLES } from "../shared/fleet.constant";
import type { CargoPackage } from "../shared/fleet.type";
import { useCargoSelection } from "../shared/useCargoSelection";

interface Props {
  item: CargoPackage;
}

export function CargoBox({ item }: Props) {
  const { selected, onClick, onPointerOver, onPointerOut } =
    useCargoSelection(item.id);
  const [width, height, depth] = item.dimensions;
  const priorityStyle = PRIORITY_STYLES[item.priority];

  return (
    <group
      onClick={onClick}
      onPointerOut={onPointerOut}
      onPointerOver={onPointerOver}
      position={item.position}
    >
      <mesh castShadow receiveShadow>
        <boxGeometry args={item.dimensions} />
        <meshStandardMaterial color="#2b2b2e" metalness={0.12} roughness={0.88} />
        <Edges color={selected ? "#ecf5a4" : "#454548"} threshold={15} />
      </mesh>
      <mesh position={[0, 0, depth / 2 + 0.012]}>
        <planeGeometry args={[width * 0.92, height * 0.82]} />
        <meshStandardMaterial color="#222224" roughness={0.9} />
      </mesh>
      <mesh position={[0, height * 0.32, depth / 2 + 0.025]}>
        <boxGeometry args={[width * 0.94, 0.035, 0.025]} />
        <meshStandardMaterial color="#48484c" />
      </mesh>
      <Html
        center
        position={[0, 0, depth / 2 + 0.05]}
        zIndexRange={[20, 0]}
      >
        <div className="pointer-events-none flex flex-col items-start gap-1 rounded-md border border-white/10 bg-fleet-background/85 px-2 py-1.5 whitespace-nowrap shadow-lg">
          <span className="font-mono text-xs font-semibold text-fleet-text">
            {item.id}
          </span>
          <span
            className={cn(
              "rounded-full border px-1.5 py-0.5 text-xs",
              priorityStyle.badgeClassName
            )}
          >
            {item.priority}
          </span>
        </div>
      </Html>
    </group>
  );
}
