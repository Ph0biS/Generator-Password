import type { GeneratorRequest,BackendGeneratorRequest } from "./types";
 function toBackendRequest(data: GeneratorRequest):BackendGeneratorRequest {
     let difficulty: 1 | 2 | 3;
     switch (data.difficulty) {
          case "easy":
               difficulty = 1;
               break;
          case "normal":
               difficulty = 2;
               break;
          case "hard":
               difficulty = 3;
               break;
          default:
               throw new Error("Некорректная сложность пароля");
     }
     return {
          len: data.length,
          col: data.count,
          dif: difficulty,
          rep: data.excludeAmbiguous
     };
}