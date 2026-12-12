import { openInspector } from "./modal";
export function renderPasswords(
  container: HTMLUListElement,
  passwords: string[],
): void {
  container.replaceChildren(); // очищаем контейнер перед добавлением новых паролей
  const isCompact =
    passwords.length > 0 &&
    passwords.every((password) => password.length <= 16);
  container.classList.toggle("is-compact", isCompact);
  passwords.forEach((password,index) => {
    const li = document.createElement("li");
    const indexSpan = document.createElement("span");
    const valueSpan = document.createElement("span");
    const arrowSpan = document.createElement("span");
    arrowSpan.textContent = "›";
    arrowSpan.setAttribute("aria-hidden", "true");
    arrowSpan.className = "password-arrow";
    valueSpan.className = "password-value";
    valueSpan.textContent = password
    indexSpan.className = "password-index";
    indexSpan.textContent = String(index+1).padStart(2,"0")
    const button = document.createElement("button");
    button.append(indexSpan,valueSpan,arrowSpan);
    button.type = "button";
    button.className =
      "password-row";
    button.addEventListener("click", () => openInspector(password));
    li.append(button);
    container.appendChild(li);
  });
}
