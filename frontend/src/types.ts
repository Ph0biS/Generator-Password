export type Difficulty = "easy" | "normal" | "hard";
export interface GeneratorRequest{
     length: number,
     count: number,
     difficulty: Difficulty,
     needHash: boolean
}
