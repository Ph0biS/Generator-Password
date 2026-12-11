const passwordInspector =
  document.querySelector<HTMLDialogElement>("#passwordInspector");
const inspectorClose =
  document.querySelector<HTMLButtonElement>("#inspector-close");
const inspectorCloseFooter = document.querySelector<HTMLButtonElement>(
  "#inspector-close-footer",
);
if (
  passwordInspector === null ||
  inspectorClose === null ||
  inspectorCloseFooter === null
)
  throw new Error("Элементы не были инициализированы");
console.log("Элементы успешно были инициализированы");
export function openInspector(): void {
  if (passwordInspector === null)
    throw new Error("Модальное окно не инициализировано");
  if (!passwordInspector.open) passwordInspector.showModal();
}
function closeInspector(): void {
  if (passwordInspector === null)
    throw new Error("Модальное окно не инициализировано");
  if (passwordInspector.open) passwordInspector.close();
}
inspectorClose.addEventListener("click",closeInspector);
inspectorCloseFooter.addEventListener("click",closeInspector);
