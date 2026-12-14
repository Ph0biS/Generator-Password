export interface GeneratorRequest {
  length: number;
  count: number;
  lowercase: boolean;
  uppercase: boolean;
  digits: boolean;
  specialChars: boolean;
  excludeAmbiguous: boolean;
}
export interface GeneratorResponse {
  passwords: string[];
}
export interface BackendGeneratorRequest {
  len: number;
  col: number;
  low: boolean;
  upp: boolean;
  dig: boolean;
  spec_sim: boolean;
  rep: boolean;
}
export type PresetConfig = Omit<GeneratorRequest, "count">;
export type ThemeName = "industrial" | "graphite" | "retro" ; 