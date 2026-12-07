import { useEffect } from "react";
import { useSetupStore } from "./setup.store";

export function useSetupPersistence(): void {
  useEffect(() => {
    void useSetupStore.persist.rehydrate();
  }, []);
}
