export type Difficulty = "easy" | "normal" | "hard";
export interface GeneratorRequest{
     length: number,
     count: number,
     difficulty: Difficulty,
     needHash: boolean
}
export interface GeneratorResponse{
     passwords: string[],
     hashes?:string[]
}
export interface BackendGeneratorRequest{
     len:number,
     col:number,
     dif:1|2|3,
     hash:boolean
}