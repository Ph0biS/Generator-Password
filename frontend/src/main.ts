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
if (
  form === null ||
  lengthInput === null ||
  numbersOfPasswords === null ||
  needHash === null ||
  passwordResult === null ||
  passwordHistory === null ||
  errorMessage === null ||
  clearHistory === null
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
  } else {
    errorMessage.innerText = "";
  }
  const difficulty = difficultyInput.value;
  console.log(difficulty);
  const generatorData = {
    length: dlina,
    count,
    difficulty,
    needHash: hash,
  };
  console.log(generatorData);
});
