import { create } from "zustand";
import { DEFAULT_SETUP } from "./setup.constant";
import type {
  PanelTab,
  SelectableObject,
  SetupValues
} from "./setup.type";

interface SetupStore extends SetupValues {
  activeTab: PanelTab;
  selectedObject: SelectableObject | null;
  setValue: <Key extends keyof SetupValues>(
    key: Key,
    value: SetupValues[Key]
  ) => void;
  setActiveTab: (tab: PanelTab) => void;
  selectObject: (object: SelectableObject) => void;
  clearSelection: () => void;
}

const OBJECT_TABS: Record<SelectableObject, PanelTab> = {
  desk: "style",
  chair: "style",
  monitor: "display",
  pc: "style",
  keyboard: "display",
  mouse: "display",
  mousepad: "lighting",
  plant: "extras",
  headphones: "extras",
  cables: "extras"
};

export const useSetupStore = create<SetupStore>()((set) => {
  return {
    ...DEFAULT_SETUP,
    activeTab: "style",
    selectedObject: null,
    setValue: (key, value) => {
      set({ [key]: value });
    },
    setActiveTab: (activeTab) => {
      set({ activeTab });
    },
    selectObject: (selectedObject) => {
      set({ selectedObject, activeTab: OBJECT_TABS[selectedObject] });
    },
    clearSelection: () => {
      set({ selectedObject: null });
    }
  };
});
