"use client";

import dynamic from "next/dynamic";
import { ConfigPanel } from "../controls/ConfigPanel";
import { StudioOverlay } from "../controls/StudioOverlay";
import { useSetupPersistence } from "../shared/useSetupPersistence";
import { SceneSkeleton } from "./SceneSkeleton";

const LazyRoomScene = dynamic(
  () => {
    return import("./RoomScene").then((module) => {
      return module.RoomScene;
    });
  },
  {
    ssr: false,
    loading: () => {
      return <SceneSkeleton />;
    },
  },
);

export function RoomExperience() {
  useSetupPersistence();

  return (
    <main className="fixed inset-0 overflow-hidden bg-canvas">
      <h1 className="sr-only">Interactive 3D room configurator</h1>
      <div className="absolute inset-0 sm:right-64">
        <LazyRoomScene />
        <StudioOverlay />
      </div>
      <ConfigPanel />
    </main>
  );
}
