import { getElement, contador } from "./components/dom";
import "./main_find";

const title = getElement("h1", HTMLHeadingElement);
title.textContent = "Contador";

const btnClicks = contador(["btn", "btn-primary"]);

const btnReset = document.createElement("button");
btnReset.textContent = "Reset";
btnReset.addEventListener("click", () => {
  btnClicks.dispatchEvent(new Event("reset"));
});

document.body.append(btnClicks, btnReset);


