import type {
  GeneratorRequest,
  BackendGeneratorRequest,
  GeneratorResponse,
} from "./types";
function toBackendRequest(data: GeneratorRequest): BackendGeneratorRequest {
  return {
    len: data.length,
    col: data.count,
    low: data.lowercase,
    upp: data.uppercase,
    dig: data.digits,
    spec_sim: data.specialChars,
    rep: data.excludeAmbiguous,
  };
}
export async function generatePasswords(
  data: GeneratorRequest,
): Promise<GeneratorResponse> {
  const response = await fetch("/api/generate", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(toBackendRequest(data)),
  });
  if (!response.ok) {
    throw new Error(`Ошибка на стороне сервера ${response.status}`);
  }
  const result = await response.json();
  if (
    !Array.isArray(result?.passwords) ||
    !result.passwords.every((password: unknown) => typeof password === "string")
  )
    throw new Error("Данные получены неправильно");
  return result;
}
