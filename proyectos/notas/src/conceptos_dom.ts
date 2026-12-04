// A - el dato

import { products } from "./services/products";}products,

  state = { products: [{ id: 1, name: "ratón", favorite: false }] };

// B - el dom

<ul>
  <li>
  <span>Ratón 19.40 </span>
    < button data - action="favorite" data - id="1" > Favorito < /button> / / data - es un dataset con el valor que yo quiera
      < button data - action="delete" > Borrar </button>
        </li>
        < li >
        <span>Teclado 29.40 </span>
          < button data - action="favorite" data - id="1" > Favorito < /button> / / data - es un dataset con el valor que yo quiera
            < button data - action="delete" > Borrar </button>
              </li>
              </ul>

// para añadir un data-set a un nodo u objto del dom usamos objeto.dataset.nombre_del_dataset = "valor_del_dataset"

button.dataset.action = "favorite";
button.dataset.id = "1";

// C - el listener escucha y colocamos casi siempre en un nodo padre que englobe a todos los hijos que quiero escuchar

const list = document.getElementById("Lista-productos");

list.addEventListener("click", (event) => {
  //esto se ejecutará solo cuando se produzca el evento

})

// closest --> muy importante y simboliza el objeto mas proximo ... que tenga tal cosa (<lo que pongo aqui es lo que busca>)
const button = event.target.closest('button[data-action]')-- > //este seria el boton pulsado
//como ya tengo el boton le puedo sacar su id

const id = Number(button.dataset.id) //lee data-id = "el numero que he pulsado y lo convertimos a number"

if (button.dataset.action === "favorite") { //leo data-action = "favorite"
  //llamo a una funcion que cambia el valor que tenga ese boton. A la funcion la llamare con el nombre Dispatch
  dispatch({ type: "favorite", id }) //hacer el cambio
}

//la funcion dispatch coge el parametro, lo busca en mi data y le cambia el valor

function dispatch(action: Action): void {
  state = reducer(state, action) //<-- cambia el dato en la DATA principal
  render(); //<-- renderizo todo con la nueva data
}
