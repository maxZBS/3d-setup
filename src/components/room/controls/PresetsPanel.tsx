import { ExportButton } from "./ExportButton";
import { ImportButton } from "./ImportButton";
import { PresetControls } from "./PresetControls";
import { ResetButton } from "./ResetButton";

export function PresetsPanel() {
  return (
    <div className="space-y-4">
      <PresetControls />
      <div className="flex items-center justify-between border-t border-white/5 pt-2">
        <span className="text-xs text-white/35">Setup actions</span>
        <div className="flex items-center">
          <ResetButton />
          <ImportButton />
          <ExportButton />
        </div>
      </div>
    </div>
  );
}
