export function renderPasswords(container: HTMLUListElement, passwords: string[]): void {
     container.replaceChildren(); // очищаем контейнер перед добавлением новых паролей
     passwords.forEach((password)=>{
          const li = document.createElement("li");
          li.textContent = password;
          li.className="border-b p-2 font-bold break-all";
          container.appendChild(li);
     })
}    