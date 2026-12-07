import { useSetupStore } from "../shared/setup.store";
import { AmbiencePanel } from "./AmbiencePanel";
import { ConfigTabs } from "./ConfigTabs";
import { PresetsPanel } from "./PresetsPanel";
import { SetupPanel } from "./SetupPanel";

export function ConfigPanel() {
  const activeTab = useSetupStore((state) => {
    return state.activeTab;
  });

  return (
    <aside
      aria-label="Setup configurator"
      className="studio-panel absolute inset-x-2 bottom-2 z-20 flex h-auto max-h-80 flex-col rounded-xl border border-white/5 bg-canvas/70 p-3 text-zinc-100 backdrop-blur-2xl sm:inset-x-auto sm:bottom-auto sm:right-4 sm:top-4 sm:max-h-96 sm:w-64"
    >
      <header className="pb-2">
        <p className="text-xs font-medium uppercase tracking-widest text-lavender">Configuration</p>
      </header>
      <ConfigTabs />
      <div
        aria-labelledby={`tab-${activeTab}`}
        className="panel-enter mt-1 min-h-0 overflow-y-auto pr-1"
        id={`panel-${activeTab}`}
        key={activeTab}
        role="tabpanel"
      >
        {activeTab === "setup" && <SetupPanel />}
        {activeTab === "ambience" && <AmbiencePanel />}
        {activeTab === "presets" && <PresetsPanel />}
      </div>
    </aside>
  );
}
