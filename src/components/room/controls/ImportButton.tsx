import { Upload } from "lucide-react";
import { useImportSetup } from "../shared/useImportSetup";
import { IconButton } from "./IconButton";

export function ImportButton() {
  const { inputRef, error, openPicker, importFile } = useImportSetup();

  return (
    <span className="relative inline-flex">
      <input
        accept="application/json,.json"
        className="sr-only"
        onChange={(event) => {
          void importFile(event.target.files?.[0]);
        }}
        ref={inputRef}
        tabIndex={-1}
        type="file"
      />
      <IconButton label="Import setup" onClick={openPicker}>
        <Upload aria-hidden="true" size={16} />
      </IconButton>
      {error && (
        <span
          className="absolute bottom-full right-0 mb-2 w-48 text-xs text-red-300"
          role="alert"
        >
          {error}
        </span>
      )}
    </span>
  );
}
