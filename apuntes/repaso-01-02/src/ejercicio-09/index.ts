type Producto = {
  id: number
  nombre: string
  precio: number
  rebajado: boolean
}

const productos: Producto[] = [
  { id: 1, nombre: 'Teclado', precio: 25, rebajado: false },
  { id: 2, nombre: 'Ratón', precio: 15, rebajado: true },
  { id: 3, nombre: 'Monitor', precio: 180, rebajado: false },
  { id: 4, nombre: 'Altavoces', precio: 45, rebajado: true },
  { id: 5, nombre: 'Webcam', precio: 60, rebajado: false }
]

function rebajar(catalogo: Producto[], id: number): Producto[] {
  return catalogo.map((producto) => {
    if (producto.id !== id) {
      return producto
    }

    return {
      ...producto,
      precio: Math.round(producto.precio * 0.9 * 100) / 100,
      rebajado: true
    }
  })
}

export function ejercicio09(): void {
  const rebajados = rebajar(productos, 3)
  console.log(rebajados)
  console.log('Original:', productos)
  console.log('Mismo array:', rebajados === productos)
  console.log('Mismo monitor:', rebajados[2] === productos[2])
  console.log('Mismo teclado:', rebajados[0] === productos[0])
  console.log(rebajar(productos, 99))
}
