import { openInspector } from "./modal";
export function renderPasswords(
  container: HTMLUListElement,
  passwords: string[],
): void {
  container.replaceChildren(); // очищаем контейнер перед добавлением новых паролей
  passwords.forEach((password) => {
    const li = document.createElement("li");
    const button = document.createElement("button");
    button.type="button";
    button.textContent= password;
    button.className = "w-full text-left p-2 rounded-lg font-bold break-all cursor-pointer hover:bg-[#143326] hover:text-green-400 transition-colors";
    button.addEventListener("click",() => openInspector(password));
    li.append(button);
    container.appendChild(li);
  });
}
