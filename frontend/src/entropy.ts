import type { PresetConfig } from "./types";
import { isValidLength } from "./validation";

export function calculateAlphabetSize(config: PresetConfig): number {
  let alphabetSize = 0;
  if (config.lowercase) {
    alphabetSize += config.excludeAmbiguous ? 23 : 26;
  }
  if(config.uppercase){
     alphabetSize+=config.excludeAmbiguous?25:26;
  }
  if(config.digits){
     alphabetSize+=config.excludeAmbiguous?8:10;
  }
  if (config.specialChars) alphabetSize += 32;
  return alphabetSize;
}
export function calculateEntropy(config: PresetConfig): number {
  const alphabetSize = calculateAlphabetSize(config);
  const passwordLength = config.length;
  if (!alphabetSize) return 0;
  if (!isValidLength(passwordLength)) return 0;
  const entropy = passwordLength * Math.log2(alphabetSize);
  return entropy;
}
