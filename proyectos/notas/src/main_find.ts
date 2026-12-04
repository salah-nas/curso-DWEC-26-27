//un label que diga usuarios , un input findUser, el buscador al estar vacio esatran todos los usuarios, si no existe ese usuario salta un alert que diga ese usuario no existe y si existe me borra toda la tabla y muestra la informacion de ese usuario. Hacemos lo mismo con product.ts ----- v3.0 al buscar no hay enter ni button ni alert, al escribir busca sobre la marcha el usuario si no esta no muestra ningun alert.


import { students } from "./services/students";
import { products } from "./services/products";
import { createTextSpan } from "./components/textSpanComponent";
import { createFind } from "./components/findComponent";
import { createTable } from "./components/tableComponent";
import { createHr } from "./components/hrComponent";

// Usuarios
const labelUsers = createTextSpan("Usuarios: ");

const studentRows = (text: string) =>
  students
    .filter((student) => student.name.toLowerCase().includes(text))
    .map((student) => [student.name, student.grade]);

let tableUsers = createTable(["Nombre", "Nota"], studentRows(""));

const findUser = createFind("findUser", (text) => {
  const newTable = createTable(["Nombre", "Nota"], studentRows(text));
  tableUsers.replaceWith(newTable);
  tableUsers = newTable;
});

// Productos
const labelProducts = createTextSpan("Productos: ");

const productRows = (text: string) =>
  products
    .filter((product) => product.name.toLowerCase().includes(text))
    .map((product) => [product.id, product.name, product.price, product.stock]);

const productHeaders = ["Id", "Nombre", "Precio", "Stock"];

let tableProducts = createTable(productHeaders, productRows(""));

const findProduct = createFind("findProduct", (text) => {
  const newTable = createTable(productHeaders, productRows(text));
  tableProducts.replaceWith(newTable);
  tableProducts = newTable;
});

document.body.append(
  labelUsers,
  findUser,
  tableUsers,
  createHr(),
  labelProducts,
  findProduct,
  tableProducts
);

