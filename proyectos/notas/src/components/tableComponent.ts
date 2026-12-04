export function createTable(
  headers: string[],
  rows: (string | number)[][],
  cssArray: string[] = []
): HTMLTableElement {
  const table = document.createElement("table");
  table.classList.add(...cssArray);

  const headRow = table.createTHead().insertRow();
  for (const header of headers) {
    const th = document.createElement("th");
    th.textContent = header;
    headRow.appendChild(th);
  }

  const body = table.createTBody();
  for (const row of rows) {
    const tr = body.insertRow();
    for (const cell of row) {
      tr.insertCell().textContent = String(cell);
    }
  }

  return table;
}
