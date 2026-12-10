import type { Difficulty } from "./types";
export function isDifficulty(value:string): value is Difficulty {
    return value=== "easy" || value === "normal" || value === "hard";
}
export function isValidLength(length: number): boolean {
    return length >= 8 && length <= 128 && Number.isInteger(length);
}
export function isValidCount(count: number): boolean {
    return count >= 1 && count <= 100 && Number.isInteger(count);
}