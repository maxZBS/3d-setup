import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import {
  DEFAULT_SETUP,
  LIGHT_MODE_SETTINGS,
  PRESET_SETUPS,
} from "./setup.constant";
import type {
  LightMode,
  PanelTab,
  SelectableObject,
  SetupPreset,
  SetupValues,
} from "./setup.type";
import { getSetupValues } from "./setup.util";

interface SetupStore extends SetupValues {
  activeTab: PanelTab;
  selectedObject: SelectableObject | null;
  setValue: <Key extends keyof SetupValues>(
    key: Key,
    value: SetupValues[Key]
  ) => void;
  setActiveTab: (tab: PanelTab) => void;
  setLightMode: (mode: LightMode) => void;
  applyPreset: (preset: SetupPreset) => void;
  replaceSetup: (setup: SetupValues) => void;
  resetSetup: () => void;
  selectObject: (object: SelectableObject) => void;
  clearSelection: () => void;
}

const OBJECT_TABS: Record<SelectableObject, PanelTab> = {
  desk: "setup",
  chair: "setup",
  monitor: "setup",
  pc: "setup",
  keyboard: "setup",
  mouse: "setup",
  mousepad: "setup",
  mug: "setup",
  plant: "setup",
  headphones: "setup",
  cables: "setup"
};

export const useSetupStore = create<SetupStore>()(
  persist(
    (set) => {
      return {
        ...DEFAULT_SETUP,
        activeTab: "setup",
        selectedObject: null,
        setValue: (key, value) => {
          set({ [key]: value });
        },
        setActiveTab: (activeTab) => {
          set({ activeTab });
        },
        setLightMode: (lightMode) => {
          set({ lightMode, ...LIGHT_MODE_SETTINGS[lightMode] });
        },
        applyPreset: (preset) => {
          set(PRESET_SETUPS[preset]);
        },
        replaceSetup: (setup) => {
          set({ ...setup, selectedObject: null });
        },
        resetSetup: () => {
          set({ ...DEFAULT_SETUP, selectedObject: null });
        },
        selectObject: (selectedObject) => {
          set({ selectedObject, activeTab: OBJECT_TABS[selectedObject] });
        },
        clearSelection: () => {
          set({ selectedObject: null });
        }
      };
    },
    {
      name: "playroom-setup",
      skipHydration: true,
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => {
        return getSetupValues(state);
      }
    }
  )
);
