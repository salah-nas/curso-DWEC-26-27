const entradas = ['7', '4.5', '9', '3', '5.5', 'hola']

function mediaNotas(entradas: string[]): {
  validas: number
  media: string | null
} {
  const notas: number[] = []

  for (const entrada of entradas) {
    const nota = Number(entrada)
    if (Number.isFinite(nota) && nota >= 0 && nota <= 10) {
      notas.push(nota)
    }
  }

  if (notas.length === 0) {
    return { validas: 0, media: null }
  }

  let suma = 0
  for (const nota of notas) {
    suma += nota
  }

  return { validas: notas.length, media: (suma / notas.length).toFixed(1) }
}

export function ejercicio08(): void {
  console.log(mediaNotas(entradas))
  console.log(mediaNotas([]))
  console.log(mediaNotas(['10', '0']))
  console.log(mediaNotas(['11', '-1', 'x']))
}
