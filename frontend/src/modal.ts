import {
  analyzePassword,
  getStrengthLabel,
  getStrengthPercent,
  getStrengthColor,
} from "./strength";
import type { PasswordCharacterTypes } from "./strength";
const passwordInspector =
  document.querySelector<HTMLDialogElement>("#passwordInspector");
const inspectorClose =
  document.querySelector<HTMLButtonElement>("#inspector-close");
const inspectorCloseFooter = document.querySelector<HTMLButtonElement>(
  "#inspector-close-footer",
);
const inspectorPassword = document.querySelector<HTMLParagraphElement>(
  "#inspector-password",
);
const inspectorLength =
  document.querySelector<HTMLParagraphElement>("#inspector-length");
const inspectorScore =
  document.querySelector<HTMLParagraphElement>("#inspector-score");
const inspectorStrength = document.querySelector<HTMLSpanElement>(
  "#inspector-strength",
);
const inspectorCrackTime = document.querySelector<HTMLParagraphElement>(
  "#inspector-crack-time",
);
const inspectorStrengthBar = document.querySelector<HTMLDivElement>(
  "#inspector-strength-bar",
);
const inspectorCharacterTypes = document.querySelector<HTMLUListElement>(
  "#inspector-character-types",
);
if (
  passwordInspector === null ||
  inspectorClose === null ||
  inspectorCloseFooter === null ||
  inspectorLength === null ||
  inspectorPassword === null ||
  inspectorScore === null ||
  inspectorStrength === null ||
  inspectorStrengthBar === null ||
  inspectorCrackTime === null ||
  inspectorCharacterTypes === null
)
  throw new Error("Элементы не были инициализированы");
console.log("Элементы успешно были инициализированы");
export function openInspector(password: string): void {
  if (passwordInspector === null)
    throw new Error("Модальное окно не инициализировано");
  if (inspectorPassword === null) throw new Error("Элемент не инициализирован");
  if (inspectorLength === null) throw new Error("Элемент не инициализирован");
  if (inspectorScore === null) throw new Error("Элемент не инициализирован");
  if (inspectorStrength === null) throw new Error("Элемент не инициализирован");
  if (inspectorCharacterTypes === null)
    throw new Error("Элемент не инициализирован");
  if (inspectorStrengthBar === null)
    throw new Error("Элемент не инициализирован");
  if (inspectorCrackTime === null)
    throw new Error("Элемент не инициализирован");
  inspectorPassword.textContent = password;
  inspectorLength.textContent = String(password.length);
  const result = analyzePassword(password);
  inspectorScore.textContent = String(result.score);
  const strength = getStrengthLabel(result.score);
  inspectorStrength.textContent = strength;
  const width = getStrengthPercent(result.score);
  const color = getStrengthColor(result.score);
  inspectorStrengthBar.style.width = `${width}%`;
  inspectorStrengthBar.style.backgroundColor = color;
  inspectorStrength.style.color = color;
  inspectorCrackTime.textContent = result.estimatedTime;
  renderCharacterTypes(inspectorCharacterTypes, result.characterTypes);
  if (!passwordInspector.open) passwordInspector.showModal();
}
function closeInspector(): void {
  if (passwordInspector === null)
    throw new Error("Модальное окно не инициализировано");
  if (passwordInspector.open) passwordInspector.close();
}
inspectorClose.addEventListener("click", closeInspector);
inspectorCloseFooter.addEventListener("click", closeInspector);
function renderCharacterTypes(
  container: HTMLUListElement,
  characterTypes: PasswordCharacterTypes,
): void {
  container.replaceChildren();
  const items = [
    { label: "Строчные буквы", present: characterTypes.hasLowercase },
    { label: "Прописные буквы", present: characterTypes.hasUppercase },
    { label: "Цифры", present: characterTypes.hasDigits },
    { label: "Специальные символы", present: characterTypes.hasSpecialChars },
  ];
  items.forEach((item) => {
    const li = document.createElement("li");
    const labelSpan = document.createElement("span");
    const statusSpan = document.createElement("span");
    labelSpan.textContent = item.label;
    statusSpan.textContent = item.present ? "Присутствуют" : "Отсутствуют";
    li.append(labelSpan, statusSpan);
    li.className =
      "flex items-center justify-between bg-[#111827] rounded-lg px-4 py-3";
    statusSpan.className = item.present
      ? "text-green-400 font-bold"
      : "text-red-400 font-bold";
    container.append(li);
  });
}
