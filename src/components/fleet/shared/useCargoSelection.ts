import type { ThreeEvent } from "@react-three/fiber";
import { useEffect } from "react";
import { useFleetStore } from "./fleet.store";

export function useCargoSelection(packageId: string) {
  const selected = useFleetStore((state) => {
    return state.selectedPackageId === packageId;
  });
  const selectPackage = useFleetStore((state) => state.selectPackage);

  useEffect(() => {
    return () => {
      document.body.style.cursor = "auto";
    };
  }, []);

  const onClick = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation();
    selectPackage(packageId);
  };

  const onPointerOver = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation();
    document.body.style.cursor = "pointer";
  };

  const onPointerOut = () => {
    document.body.style.cursor = "auto";
  };

  return { selected, onClick, onPointerOver, onPointerOut };
}
