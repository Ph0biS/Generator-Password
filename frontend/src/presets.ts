import type { PresetConfig } from "./types";
export type PresetName = "standard" | "strong" | "maximum";
export const PRESETS: Record<PresetName, PresetConfig> = {
  standard: {
    length: 16,
    lowercase: true,
    uppercase: false,
    digits: true,
    specialChars: false,
    excludeAmbiguous: false,
  },
  strong: {
    length: 32,
    lowercase: true,
    uppercase: true,
    digits: false,
    specialChars: true,
    excludeAmbiguous: false,
  },
  maximum: {
    length: 128,
    lowercase: true,
    uppercase: true,
    digits: true,
    specialChars: true,
    excludeAmbiguous: true,
  },
};
export function isPresetName(value: string | undefined): value is PresetName {
  return value === "standard" || value === "strong" || value === "maximum";
}
