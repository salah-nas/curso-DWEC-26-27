export function createHr(cssArray: string[] = []): HTMLHRElement {
  const hr = document.createElement("hr");
  hr.classList.add(...cssArray);
  return hr;
};
