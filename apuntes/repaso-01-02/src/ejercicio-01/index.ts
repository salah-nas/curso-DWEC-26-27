const lecturas = ['21.5', '19', '', '23.5', 'error', '20']

function analizarLecturas(lecturas: string[]): {
  validas: number
  descartadas: number
  media: string
} {
  let validas = 0
  let descartadas = 0
  let suma = 0

  for (const lectura of lecturas) {
    

    if (lectura != 'error' && lectura != '') {
      validas++
      suma += Number(lectura);
    } else {
      descartadas+= Number(lectura);
    }
  }

  const media = (suma / validas).toFixed(1);

  return { validas, descartadas, media }
}

export function ejercicio01(): void {
  console.log(analizarLecturas(lecturas))
  console.log(analizarLecturas([]))
  console.log(analizarLecturas(['0']))
}
