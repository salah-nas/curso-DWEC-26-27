//funcion fabrica que genere saludos


function makeGreeter(greeting: string): (name: string) => string {

  return (name) => `${greeting} - ${name}`
}

const morning = makeGreeter("Buenos días")
const evening = makeGreeter("Buenas noches")

console.log(['Ana', 'Luis', 'Pablo'].map(morning()))


//conversor de diferentes unidades
function makeConverter(factor: number): (value: number) => number {
  return (value) => value * factor;
}

const kmToMiles = makeConverter(0.621)
const eurosToDollars = makeConverter(1.08)

console.log(kmToMiles(10).toFixed(2))
console.log(eurosToDollars(100).toFixed(2))

// function make(dato){
// return
}

//vamos a crear un marcador de cualquier competicion
//

function makeScoreBoard(): { scoreHome: () => void; scoreAway: () => void; result: () => string } {
  //declaro las variabls que aumulan las puntuaciones del home y del away
  //
  let home = 0;
  let away = 0;
  return {
    scoreHome: () => { home += 1 },
    scoreAway: () => { away += 1 },
    result: () => `${home} -- ${away}`
  }
}


const granadaToMalaga = makeScoreBoard();

granadaToMalaga.scoreHome()
granadaToMalaga.scoreHome()
granadaToMalaga.scoreAway()

console.log(granadaToMalaga.result())
