export function createFind(
  placeholder: string,
  onSearch: (text: string) => void,
  cssArray: string[] = []
): HTMLInputElement {
  const input = document.createElement("input");
  input.type = "text";
  input.placeholder = placeholder;
  input.classList.add(...cssArray);

  // Busca sobre la marcha, sin enter ni botón
  input.addEventListener("input", () => {
    onSearch(input.value.trim().toLowerCase());
  });

  return input;
}
