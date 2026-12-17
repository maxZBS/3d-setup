import { create } from "zustand";
import { PACKAGES } from "./package.constant";
import type { FleetTab } from "./fleet.type";

interface FleetStore {
  activeTab: FleetTab;
  selectedPackageId: string;
  offline: boolean;
  routeActive: boolean;
  setActiveTab: (tab: FleetTab) => void;
  selectPackage: (packageId: string) => void;
  toggleOffline: () => void;
  toggleRoute: () => void;
}

export const useFleetStore = create<FleetStore>()((set) => {
  return {
    activeTab: "cargo",
    selectedPackageId: PACKAGES[1].id,
    offline: false,
    routeActive: false,
    setActiveTab: (activeTab) => {
      set({ activeTab });
    },
    selectPackage: (selectedPackageId) => {
      set({ selectedPackageId });
    },
    toggleOffline: () => {
      set((state) => {
        return { offline: !state.offline, routeActive: false };
      });
    },
    toggleRoute: () => {
      set((state) => {
        return { routeActive: !state.routeActive, offline: false };
      });
    }
  };
});
