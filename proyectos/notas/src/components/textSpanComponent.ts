export function createTextSpan(text: string, cssArray: string[] = []): HTMLSpanElement {
  const span = document.createElement("span");
  span.textContent = text;
  span.classList.add(...cssArray);
  return span;
}
