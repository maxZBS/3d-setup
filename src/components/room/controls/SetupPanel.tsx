import { useSetupStore } from "../shared/setup.store";
import type {
  ChairVariant,
  KeyboardVariant,
  MonitorType,
  MouseVariant,
  SelectableObject,
} from "../shared/setup.type";
import { ChoiceControl } from "./ChoiceControl";
import { ColorControl } from "./ColorControl";
import { ExtrasPanel } from "./ExtrasPanel";
import { MaterialControl } from "./MaterialControl";
import { SetupSection } from "./SetupSection";

const MONITORS: Array<{ id: MonitorType; label: string }> = [
  { id: "single", label: "Single" },
  { id: "ultrawide", label: "Ultrawide" },
  { id: "dual", label: "Dual" }
];
const KEYBOARDS: Array<{ id: KeyboardVariant; label: string }> = [
  { id: "full", label: "Full size" },
  { id: "tkl", label: "TKL" },
  { id: "compact", label: "60%" }
];
const MICE: Array<{ id: MouseVariant; label: string }> = [
  { id: "classic", label: "Classic" },
  { id: "ergonomic", label: "Ergonomic" },
  { id: "ultralight", label: "Ultralight" }
];
const CHAIRS: Array<{ id: ChairVariant; label: string }> = [
  { id: "gaming", label: "Gaming" },
  { id: "office", label: "Office mesh" },
  { id: "stool", label: "Stool" }
];

export function SetupPanel() {
  const state = useSetupStore();
  const selected = state.selectedObject ?? "desk";
  const expanded =
    selected === "mousepad" ||
    selected === "mug" ||
    selected === "plant" ||
    selected === "headphones" ||
    selected === "cables"
      ? "plant"
      : selected;
  const select = (object: SelectableObject) => {
    state.selectObject(object);
  };

  return (
    <div>
      <SetupSection expanded={expanded === "desk"} label="Desk" object="desk" onSelect={select}>
        <MaterialControl onChange={(value) => { state.setValue("deskMaterial", value); }} value={state.deskMaterial} />
        <ColorControl label="Color" onChange={(value) => { state.setValue("deskColor", value); }} value={state.deskColor} />
      </SetupSection>
      <SetupSection expanded={expanded === "monitor"} label="Monitor" object="monitor" onSelect={select}>
        <ChoiceControl label="Layout" onChange={(value) => { state.setValue("monitorType", value); }} options={MONITORS} value={state.monitorType} />
      </SetupSection>
      <SetupSection expanded={expanded === "pc"} label="PC" object="pc" onSelect={select}>
        <ColorControl label="Case color" onChange={(value) => { state.setValue("pcCaseColor", value); }} value={state.pcCaseColor} />
      </SetupSection>
      <SetupSection expanded={expanded === "keyboard"} label="Keyboard" object="keyboard" onSelect={select}>
        <ChoiceControl label="Variant" onChange={(value) => { state.setValue("keyboardVariant", value); }} options={KEYBOARDS} value={state.keyboardVariant} />
        <ColorControl label="Keycaps" onChange={(value) => { state.setValue("keycapColor", value); }} value={state.keycapColor} />
      </SetupSection>
      <SetupSection expanded={expanded === "mouse"} label="Mouse" object="mouse" onSelect={select}>
        <ChoiceControl label="Variant" onChange={(value) => { state.setValue("mouseVariant", value); }} options={MICE} value={state.mouseVariant} />
      </SetupSection>
      <SetupSection expanded={expanded === "chair"} label="Chair" object="chair" onSelect={select}>
        <ChoiceControl label="Variant" onChange={(value) => { state.setValue("chairVariant", value); }} options={CHAIRS} value={state.chairVariant} />
        <ColorControl label="Color" onChange={(value) => { state.setValue("chairColor", value); }} value={state.chairColor} />
      </SetupSection>
      <SetupSection expanded={expanded === "plant"} label="Extras" object="plant" onSelect={select}>
        <ExtrasPanel />
      </SetupSection>
    </div>
  );
}
