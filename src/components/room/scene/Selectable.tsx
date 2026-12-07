import { Select } from "@react-three/postprocessing";
import type { ReactNode } from "react";
import type { SelectableObject } from "../shared/setup.type";
import { useSelectable } from "../shared/useSelectable";

interface Props {
  children: ReactNode;
  object: SelectableObject;
}

export function Selectable({ children, object }: Props) {
  const { selected, onClick, onPointerOver, onPointerOut } = useSelectable(
    object,
  );

  return (
    <Select enabled={selected}>
      <group
        onClick={onClick}
        onPointerOut={onPointerOut}
        onPointerOver={onPointerOver}
      >
        {children}
      </group>
    </Select>
  );
}
