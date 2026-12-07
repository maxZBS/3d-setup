import { useRef, useState } from "react";
import { useSetupStore } from "./setup.store";
import { parseSetupJson } from "./setup.validation";

export function useImportSetup() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<string | null>(null);
  const replaceSetup = useSetupStore((state) => {
    return state.replaceSetup;
  });

  const openPicker = () => {
    inputRef.current?.click();
  };
  const importFile = async (file: File | undefined) => {
    if (!file) {
      return;
    }
    try {
      const result = parseSetupJson(await file.text());
      if (!result.success) {
        setError(result.error);
        return;
      }
      replaceSetup(result.setup);
      setError(null);
    } catch {
      setError("The setup file could not be read.");
    } finally {
      if (inputRef.current) {
        inputRef.current.value = "";
      }
    }
  };

  return { inputRef, error, openPicker, importFile };
}
