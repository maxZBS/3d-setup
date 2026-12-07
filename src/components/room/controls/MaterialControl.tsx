import { cn } from "../shared/cn.util";
import type { DeskMaterial } from "../shared/setup.type";

interface Props {
  value: DeskMaterial;
  onChange: (value: DeskMaterial) => void;
}

const MATERIALS: Array<{ id: DeskMaterial; label: string }> = [
  { id: "matte", label: "Matte" },
  { id: "glossy", label: "Glossy" },
  { id: "wood", label: "Wood" }
];

export function MaterialControl({ value, onChange }: Props) {
  return (
    <fieldset className="space-y-2">
      <legend className="text-xs font-medium uppercase tracking-widest text-white/50">
        Desk material
      </legend>
      <div className="grid grid-cols-3 border-b border-white/10">
        {MATERIALS.map((material) => {
          return (
            <button
              aria-pressed={value === material.id}
              className={cn(
                "-mb-px min-h-11 border-b border-transparent px-1 text-xs text-white/45 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-lavender",
                value === material.id && "border-lavender text-lavender",
              )}
              key={material.id}
              onClick={() => {
                onChange(material.id);
              }}
              type="button"
            >
              {material.label}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
