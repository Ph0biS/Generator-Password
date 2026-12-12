import type { GeneratorRequest, GeneratorResponse } from "./types";
import { isValidCount, isValidLength, isValidSelection } from "./validation";
import { renderPasswords } from "./render";
import { generatePasswords } from "./api";
import { initRotaryKnob } from "./components/rotary-knob";
const form = document.querySelector<HTMLFormElement>("#generator-form"); //взяли форму со страницы
const lengthInput =
  document.querySelector<HTMLInputElement>("#password-length"); // взяли длину пароля
const numbersOfPasswords =
  document.querySelector<HTMLInputElement>("#password-count"); // взяли количество паролей которые запрашивает пользователь
const excludeAmbiguousInput =
  document.querySelector<HTMLInputElement>("#exclude-ambiguous");
const passwordResult =
  document.querySelector<HTMLUListElement>("#password-results");
const passwordHistory =
  document.querySelector<HTMLUListElement>("#password-history");
const errorMessage =
  document.querySelector<HTMLParagraphElement>("#error-message");
const clearHistory =
  document.querySelector<HTMLButtonElement>("#clear-history");
const lowercaseInput = document.querySelector<HTMLInputElement>("#lowercase");
const uppercaseInput = document.querySelector<HTMLInputElement>("#uppercase");
const digitsInput = document.querySelector<HTMLInputElement>("#digits");
const specialCharsInput =
  document.querySelector<HTMLInputElement>("#special-chars");
document.querySelectorAll<HTMLElement>(".rotary-control").forEach(initRotaryKnob);
const passwordTotal = document.querySelector<HTMLSpanElement>("#password-total");
if (
  form === null ||
  lengthInput === null ||
  numbersOfPasswords === null ||
  excludeAmbiguousInput === null ||
  passwordResult === null ||
  passwordHistory === null ||
  errorMessage === null ||
  clearHistory === null ||
  lowercaseInput === null ||
  uppercaseInput === null ||
  digitsInput === null ||
  specialCharsInput === null ||
  passwordTotal === null

)
  throw new Error("Такого элемента на странице не существует"); //Проверка на существование элементов
console.log("Все элементы успешно инициализированы");
form.addEventListener("submit", async (event) => {
  event.preventDefault();
  console.log("Форма успешно отправлена");
  const dlina = lengthInput.valueAsNumber;
  const count = numbersOfPasswords.valueAsNumber;
  const excludeAmbiguous = excludeAmbiguousInput.checked;
  const lowcase = lowercaseInput.checked;
  const upcase = uppercaseInput.checked;
  const dig = digitsInput.checked;
  const spec = specialCharsInput.checked;
  console.log(dlina, count, excludeAmbiguous);
  if (!isValidSelection(lowcase, upcase, dig, spec)) {
    errorMessage.innerText = "Выберите хотя бы одну категорию символов";
    return;
  }
  if (!isValidLength(dlina)) {
    errorMessage.innerText =
      "Длина пароля должна быть целым числом от 8 до 128";
    return;
  }
  if (!isValidCount(count)) {
    errorMessage.innerText =
      "Количество паролей должно быть целым числом от 1 до 250";
    return;
  }
  errorMessage.innerText = "";
  const generatorData: GeneratorRequest = {
    length: dlina,
    count,
    lowercase: lowcase,
    uppercase: upcase,
    digits: dig,
    specialChars: spec,
    excludeAmbiguous,
  };
  console.log(generatorData);
  const result = await generatePasswords(generatorData);
  renderPasswords(passwordResult, result.passwords);
  passwordTotal.textContent = String(result.passwords.length).padStart(3,"0");
});
