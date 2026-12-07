import { RotateCcw } from "lucide-react";
import { useSetupStore } from "../shared/setup.store";
import { IconButton } from "./IconButton";

export function ResetButton() {
  const resetSetup = useSetupStore((state) => {
    return state.resetSetup;
  });

  return (
    <IconButton label="Reset setup" onClick={resetSetup}>
      <RotateCcw aria-hidden="true" size={16} />
    </IconButton>
  );
}
