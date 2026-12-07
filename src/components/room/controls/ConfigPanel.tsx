import { useSetupStore } from "../shared/setup.store";
import { ConfigTabs } from "./ConfigTabs";
import { DisplayPanel } from "./DisplayPanel";
import { ExtrasPanel } from "./ExtrasPanel";
import { LightingPanel } from "./LightingPanel";
import { StylePanel } from "./StylePanel";

export function ConfigPanel() {
  const activeTab = useSetupStore((state) => {
    return state.activeTab;
  });
  const selectedObject = useSetupStore((state) => {
    return state.selectedObject;
  });

  return (
    <aside
      aria-label="Setup configurator"
      className="absolute inset-x-2 bottom-2 z-20 flex h-1/2 flex-col rounded-xl border border-white/10 bg-canvas/70 p-4 text-zinc-100 backdrop-blur-2xl sm:inset-x-auto sm:bottom-4 sm:right-4 sm:top-4 sm:h-auto sm:w-72 xl:w-80"
    >
      <header className="pb-4">
        <p className="text-xs font-medium uppercase tracking-widest text-lavender">
          Configuration
        </p>
        <h2 className="mt-2 text-2xl font-medium tracking-tight text-white">
          Studio <em className="font-editorial font-normal">details.</em>
        </h2>
        <p aria-live="polite" className="mt-2 text-xs text-white/40">
          {selectedObject
            ? `Selected object: ${selectedObject}`
            : "Select an object to edit its details."}
        </p>
      </header>
      <ConfigTabs />
      <div
        aria-labelledby={`tab-${activeTab}`}
        className="panel-enter mt-3 min-h-0 flex-1 overflow-y-auto pr-1"
        id={`panel-${activeTab}`}
        key={activeTab}
        role="tabpanel"
      >
        {activeTab === "style" && <StylePanel />}
        {activeTab === "display" && <DisplayPanel />}
        {activeTab === "lighting" && <LightingPanel />}
        {activeTab === "extras" && <ExtrasPanel />}
      </div>
    </aside>
  );
}
