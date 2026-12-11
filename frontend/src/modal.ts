import {
  analyzePassword,
  getStrengthLabel,
  getStrengthPercent,
  getStrengthColor,
} from "./strength";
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
if (
  passwordInspector === null ||
  inspectorClose === null ||
  inspectorCloseFooter === null ||
  inspectorLength === null ||
  inspectorPassword === null ||
  inspectorScore == null ||
  inspectorStrength === null ||
  inspectorStrengthBar === null ||
  inspectorCrackTime === null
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
  if (!passwordInspector.open) passwordInspector.showModal();
}
function closeInspector(): void {
  if (passwordInspector === null)
    throw new Error("Модальное окно не инициализировано");
  if (passwordInspector.open) passwordInspector.close();
}
inspectorClose.addEventListener("click", closeInspector);
inspectorCloseFooter.addEventListener("click", closeInspector);
