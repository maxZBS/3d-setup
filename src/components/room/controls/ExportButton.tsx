import { Download } from "lucide-react";
import { useSetupStore } from "../shared/setup.store";
import { getSetupValues } from "../shared/setup.util";
import { IconButton } from "./IconButton";

export function ExportButton() {
  const exportSetup = () => {
    const setup = getSetupValues(useSetupStore.getState());
    const blob = new Blob([JSON.stringify(setup, null, 2)], {
      type: "application/json"
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "playroom-setup.json";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <IconButton label="Export setup" onClick={exportSetup}>
      <Download aria-hidden="true" size={16} />
    </IconButton>
  );
}
