import { useSetupStore } from "../shared/setup.store";
import { ColorControl } from "./ColorControl";
import { MaterialControl } from "./MaterialControl";

export function StylePanel() {
  const deskColor = useSetupStore((state) => {
    return state.deskColor;
  });
  const deskMaterial = useSetupStore((state) => {
    return state.deskMaterial;
  });
  const chairColor = useSetupStore((state) => {
    return state.chairColor;
  });
  const pcCaseColor = useSetupStore((state) => {
    return state.pcCaseColor;
  });
  const wallColor = useSetupStore((state) => {
    return state.wallColor;
  });
  const setValue = useSetupStore((state) => {
    return state.setValue;
  });

  return (
    <div className="space-y-7">
      <ColorControl
        label="Desk color"
        onChange={(color) => {
          setValue("deskColor", color);
        }}
        value={deskColor}
      />
      <MaterialControl
        onChange={(material) => {
          setValue("deskMaterial", material);
        }}
        value={deskMaterial}
      />
      <ColorControl
        label="Chair color"
        onChange={(color) => {
          setValue("chairColor", color);
        }}
        value={chairColor}
      />
      <ColorControl
        label="PC case color"
        onChange={(color) => {
          setValue("pcCaseColor", color);
        }}
        value={pcCaseColor}
      />
      <ColorControl
        label="Wall color"
        onChange={(color) => {
          setValue("wallColor", color);
        }}
        value={wallColor}
      />
    </div>
  );
}
