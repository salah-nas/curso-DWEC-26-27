type Linea = {
  nombre: string
  unidades: number
  precio: number
}

const cesta: Linea[] = [
  { nombre: 'Teclado', unidades: 1, precio: 25 },
  { nombre: 'Monitor', unidades: 2, precio: 180 },
  { nombre: 'Cable', unidades: 0, precio: 8 }
]

function resumenCesta(cesta: Linea[]): {
  base: number
  conIva: number
  pendientes: number
} {
  let base = 0
  let pendientes = 0

  for (const linea of cesta) {
    console.log(`${linea.nombre}: ${linea.unidades === 0 ? 'Pendiente' : 'En cesta'}`)
    base += linea.unidades * linea.precio
    pendientes += linea.unidades === 0 ? 1 : 0
  }

  return { base, conIva: base * 1.21, pendientes }
}

export function ejercicio10(): void {
  console.log(resumenCesta(cesta))
  console.log(resumenCesta([]))
}
