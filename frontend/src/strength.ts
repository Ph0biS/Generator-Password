import { ZxcvbnFactory } from "@zxcvbn-ts/core";
import * as common from "@zxcvbn-ts/language-common";
import * as ru from "@zxcvbn-ts/language-ru";
import * as en from "@zxcvbn-ts/language-en";
const options = {
  translations: ru.translations, //Тексты рекомендаций
  graphs: common.adjacencyGraphs, //Связь между клавишами клавиатуры
  dictionary: {
    //Spread словари известных слов и шаблонов
    ...common.dictionary,
    ...ru.dictionary,
    ...en.dictionary,
  },
};
const zxcvbn = new ZxcvbnFactory(options); //Создание экземпляра анализатора на основе объекта настроек
export interface PasswordAnalysis {
  score: number;
  estimatedTime: string;
  characterTypes: PasswordCharacterTypes;
}
export interface PasswordCharacterTypes {
  hasLowercase: boolean;
  hasUppercase: boolean;
  hasDigits: boolean;
  hasSpecialChars: boolean;
}
export function getStrengthLabel(score: number): string {
  switch (score) {
    case 0:
      return "Очень слабый";
    case 1:
      return "Слабый";
    case 2:
      return "Средний";
    case 3:
      return "Надежный";
    case 4:
      return "Очень надежный";
    default:
      return "Оценка не определена";
  }
}
export function getStrengthPercent(score: number): number {
  return Number.isInteger(score) && score >= 0 && score <= 4
    ? score * 20 + 20
    : 0;
}
export function getStrengthColor(score: number): string {
  const colors = ["#ef4444", "#f97316", "#eab308", "#84cc16", "#22c55e"];
  return colors[score] ?? "#64748b";
}
export function analyzePassword(password: string): PasswordAnalysis {
  const result = zxcvbn.check(password);
  const characterTypes = getPasswordCharacterTypes(password);
  return {
    score: result.score,
    estimatedTime: result.crackTimes.offlineSlowHashingXPerSecond.display,
    characterTypes,
  };
}
export function getPasswordCharacterTypes(
  password: string,
): PasswordCharacterTypes {
  const hasLowercase = /[a-z]/.test(password);
  const hasUppercase = /[A-Z]/.test(password);
  const hasDigits = /[0-9]/.test(password);
  const hasSpecialChars = /[^a-zA-Z0-9\s]/.test(password);
  return {
    hasLowercase,
    hasUppercase,
    hasDigits,
    hasSpecialChars,
  };
}
