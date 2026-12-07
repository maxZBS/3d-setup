import { useSetupStore } from "../shared/setup.store";
import { ToggleControl } from "./ToggleControl";

export function ExtrasPanel() {
  const showChair = useSetupStore((state) => {
    return state.showChair;
  });
  const showPlant = useSetupStore((state) => {
    return state.showPlant;
  });
  const showHeadphones = useSetupStore((state) => {
    return state.showHeadphones;
  });
  const showCables = useSetupStore((state) => {
    return state.showCables;
  });
  const setValue = useSetupStore((state) => {
    return state.setValue;
  });

  return (
    <fieldset className="space-y-2">
      <legend className="mb-3 text-xs font-medium uppercase tracking-widest text-white/50">
        Visible objects
      </legend>
      <ToggleControl
        checked={showChair}
        label="Chair"
        onChange={(checked) => {
          setValue("showChair", checked);
        }}
      />
      <ToggleControl
        checked={showPlant}
        label="Plant"
        onChange={(checked) => {
          setValue("showPlant", checked);
        }}
      />
      <ToggleControl
        checked={showHeadphones}
        label="Headphones"
        onChange={(checked) => {
          setValue("showHeadphones", checked);
        }}
      />
      <ToggleControl
        checked={showCables}
        label="Cables"
        onChange={(checked) => {
          setValue("showCables", checked);
        }}
      />
    </fieldset>
  );
}
