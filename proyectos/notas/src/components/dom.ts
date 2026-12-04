

export function getElement<T extends Element>(selector: string, type: new () => T): T {
  const element = document.querySelector(selector);
  if (!(element instanceof type)) {
    throw new Error(`No se encuentra el selector ${selector} o no es del tipo`);
  }
  return element;
}


export function contador(cssArray: string[]): HTMLButtonElement {
  const button = document.createElement("button");
  button.classList.add(...cssArray);

  let clicks = 0;
  const render = () => {
    button.textContent = `Clicks: ${clicks}`;
  };
  render();

  button.addEventListener("click", () => {
    clicks++;
    render();
  });

  // Permite reiniciar el contador desde fuera
  button.addEventListener("reset", () => {
    clicks = 0;
    render();
  });

  return button;
}

export function createHr(cssArray: string[] = []): HTMLHRElement {
  const hr = document.createElement("hr");
  hr.classList.add(...cssArray);
  return hr;
};
