import type { GeneratorRequest, GeneratorResponse } from "./types";
import { isDifficulty, isValidCount, isValidLength } from "./validation";
import { renderPasswords } from "./render";
const form = document.querySelector<HTMLFormElement>("#generator-form"); //взяли форму со страницы
const lengthInput =
  document.querySelector<HTMLInputElement>("#password-length"); // взяли длину пароля
const numbersOfPasswords =
  document.querySelector<HTMLInputElement>("#password-count"); // взяли количество паролей которые запрашивает пользователь
const needHash = document.querySelector<HTMLInputElement>("#need-hash");
const passwordResult =
  document.querySelector<HTMLUListElement>("#password-results");
const passwordHistory =
  document.querySelector<HTMLUListElement>("#password-history");
const errorMessage =
  document.querySelector<HTMLParagraphElement>("#error-message");
const clearHistory =
  document.querySelector<HTMLButtonElement>("#clear-history");
const hashSection = document.querySelector<HTMLElement>("#hash-section");
const hashResults = document.querySelector<HTMLUListElement>("#hash-results");
if (
  form === null ||
  lengthInput === null ||
  numbersOfPasswords === null ||
  needHash === null ||
  passwordResult === null ||
  passwordHistory === null ||
  errorMessage === null ||
  clearHistory === null ||
  hashSection === null ||
  hashResults === null
)
  throw new Error("Такого элемента на странице не существует"); //Проверка на существование элементов
console.log("Все элементы успешно инициализированы");
form.addEventListener("submit", (event) => {
  event.preventDefault();
  console.log("Форма успешно отправлена");
  const dlina = lengthInput.valueAsNumber;
  const count = numbersOfPasswords.valueAsNumber;
  const hash = needHash.checked;
  console.log(dlina, count, hash);
  const difficultyInput = document.querySelector<HTMLInputElement>(
    "input[name='difficulty']:checked",
  );
  if (difficultyInput === null) {
    errorMessage.innerText = "Обязательно выберите сложность пароля";
    return;
  }
  const difficulty = difficultyInput.value;
  if (!isDifficulty(difficulty)) {
    errorMessage.innerText = "Некорректная сложность пароля";
    return;
  }
  if (!isValidLength(dlina)) {
    errorMessage.innerText =
      "Длина пароля должна быть целым числом от 8 до 128";
    return;
  }
  if (!isValidCount(count)) {
    errorMessage.innerText =
      "Количество паролей должно быть целым числом от 1 до 100";
    return;
  }
  errorMessage.innerText = "";
  const generatorData: GeneratorRequest = {
    length: dlina,
    count,
    difficulty,
    needHash: hash,
  };
  console.log(generatorData);
  const testResponse: GeneratorResponse = {
    passwords: ["password1", "password2", "password3"],
    hashes: ["test-hash-1", "test-hash-2"],
  };
  renderPasswords(passwordResult, testResponse.passwords);
  if (
    hash &&
    testResponse.hashes !== undefined &&
    testResponse.hashes.length > 0
  ) {
    hashSection.classList.remove("hidden");
    renderPasswords(hashResults, testResponse.hashes);
  } else {
    hashResults.replaceChildren();
    hashSection.classList.add("hidden");
  }
});
