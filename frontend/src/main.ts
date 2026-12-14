import type { GeneratorRequest, PresetConfig } from "./types";
import { isValidCount, isValidLength, isValidSelection } from "./validation";
import { renderPasswords } from "./render";
import { generatePasswords } from "./api";
import { PRESETS, isPresetName } from "./presets";
import { initRotaryKnob } from "./components/rotary-knob";
import { calculateAlphabetSize, calculateEntropy } from "./entropy";
import "./theme";

const form = document.querySelector<HTMLFormElement>("#generator-form"); //взяли форму со страницы
const lengthInput =
  document.querySelector<HTMLInputElement>("#password-length"); // взяли длину пароля
const numbersOfPasswords =
  document.querySelector<HTMLInputElement>("#password-count"); // взяли количество паролей которые запрашивает пользователь
const excludeAmbiguousInput =
  document.querySelector<HTMLInputElement>("#exclude-ambiguous");
const passwordResult =
  document.querySelector<HTMLUListElement>("#password-results");
const errorMessage =
  document.querySelector<HTMLParagraphElement>("#error-message");
const lowercaseInput = document.querySelector<HTMLInputElement>("#lowercase");
const uppercaseInput = document.querySelector<HTMLInputElement>("#uppercase");
const digitsInput = document.querySelector<HTMLInputElement>("#digits");
const specialCharsInput =
  document.querySelector<HTMLInputElement>("#special-chars");
document
  .querySelectorAll<HTMLElement>(".rotary-control")
  .forEach(initRotaryKnob);
const passwordTotal =
  document.querySelector<HTMLSpanElement>("#password-total");
const presetButtons =
  document.querySelectorAll<HTMLButtonElement>(".preset-key");
const entropyValue = document.querySelector<HTMLSpanElement>("#entropy-value");
const entropyProgress =
  document.querySelector<HTMLProgressElement>("#entropy-progress");
const entropyAlphabet =
  document.querySelector<HTMLSpanElement>("#entropy-alphabet");
const entropyLength =
  document.querySelector<HTMLSpanElement>("#entropy-length");
if (
  form === null ||
  lengthInput === null ||
  numbersOfPasswords === null ||
  excludeAmbiguousInput === null ||
  passwordResult === null ||
  errorMessage === null ||
  lowercaseInput === null ||
  uppercaseInput === null ||
  digitsInput === null ||
  specialCharsInput === null ||
  passwordTotal === null ||
  presetButtons.length !== 3 ||
  entropyValue === null ||
  entropyProgress === null ||
  entropyAlphabet === null ||
  entropyLength === null
)
  throw new Error("Такого элемента на странице не существует"); //Проверка на существование элементов
console.log("Все элементы успешно инициализированы");

const defaultConfig: PresetConfig = {
  length: lengthInput.valueAsNumber,
  lowercase: lowercaseInput.checked,
  uppercase: uppercaseInput.checked,
  digits: digitsInput.checked,
  specialChars: specialCharsInput.checked,
  excludeAmbiguous: excludeAmbiguousInput.checked,
};
const updateEntropyDisplay = (): void => {
  const length = lengthInput.valueAsNumber;
  const lowercase = lowercaseInput.checked;
  const uppercase = uppercaseInput.checked;
  const digits = digitsInput.checked;
  const specialChars = specialCharsInput.checked;
  const excludeAmbiguous = excludeAmbiguousInput.checked;
  const config: PresetConfig = {
    length,
    lowercase,
    uppercase,
    digits,
    specialChars,
    excludeAmbiguous,
  };
  const alphabetSize = calculateAlphabetSize(config);
  const entropy = calculateEntropy(config);
  entropyValue.textContent = entropy.toFixed(2);
  entropyAlphabet.textContent = String(alphabetSize).padStart(3, "0");
  if (isValidLength(length)) {
    entropyLength.textContent = String(length).padStart(3, "0");
  } else entropyLength.textContent = "000";
  entropyProgress.value = Math.min(entropy, entropyProgress.max);
};
updateEntropyDisplay();
const applyConfig = (config: PresetConfig): void => {
  lengthInput.valueAsNumber = config.length;
  lowercaseInput.checked = config.lowercase;
  uppercaseInput.checked = config.uppercase;
  digitsInput.checked = config.digits;
  specialCharsInput.checked = config.specialChars;
  excludeAmbiguousInput.checked = config.excludeAmbiguous;
  updateEntropyDisplay();
  lengthInput.dispatchEvent(new Event("input", { bubbles: true }));
};
const deactivatePresets = (): void => {
  presetButtons.forEach((button) => {
    button.setAttribute("aria-pressed", "false");
  });
};
const matchesConfig = (config: PresetConfig): boolean => {
  return (
    lengthInput.valueAsNumber === config.length &&
    lowercaseInput.checked === config.lowercase &&
    uppercaseInput.checked === config.uppercase &&
    digitsInput.checked === config.digits &&
    specialCharsInput.checked === config.specialChars &&
    excludeAmbiguousInput.checked === config.excludeAmbiguous
  );
};
const syncActivePreset = (): void => {
  presetButtons.forEach((button) => {
    const isActive = button.getAttribute("aria-pressed") === "true";
    if (!isActive) return;
    const presetName = button.dataset.preset;
    const result = isPresetName(presetName);
    if (!result) return;
    const config = PRESETS[presetName];
    if (!matchesConfig(config)) deactivatePresets();
  });
};
presetButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const presetName = button.dataset.preset;
    const result = isPresetName(presetName);
    if (!result) return;
    const config = PRESETS[presetName];
    const isActive = button.getAttribute("aria-pressed") === "true";
    if (isActive) {
      applyConfig(defaultConfig);
      button.setAttribute("aria-pressed", "false");
      return;
    }
    applyConfig(config);
    presetButtons.forEach((presetButton) => {
      if (presetButton === button)
        presetButton.setAttribute("aria-pressed", "true");
      else presetButton.setAttribute("aria-pressed", "false");
    });
  });
});
form.addEventListener("rotarychange", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLElement)) return;
  const result = target.dataset.rotary;
  if (result !== "length") return;
  syncActivePreset();
  updateEntropyDisplay()
});
form.addEventListener("input", (event) => {
  if (event.isTrusted === false) return;
  if (event.target === numbersOfPasswords) return;
  syncActivePreset();
  updateEntropyDisplay()
});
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
  passwordTotal.textContent = String(result.passwords.length).padStart(3, "0");
});
