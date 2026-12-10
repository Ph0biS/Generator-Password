export type Difficulty = "easy" | "normal" | "hard";
export interface GeneratorRequest{
     length: number,
     count: number,
     difficulty: Difficulty,
     excludeAmbiguous: boolean
}
export interface GeneratorResponse{
     passwords: string[]
}
export interface BackendGeneratorRequest{
     len:number,
     col:number,
     dif:1|2|3,
     rep:boolean
}