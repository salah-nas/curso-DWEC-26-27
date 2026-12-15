# Relación de repaso · Unidades 01 y 02

Tienes delante diez ejercicios que reúnen lo trabajado en **Decisiones, bucles
y funciones** (unidad 01) y **Arrays y objetos** (unidad 02). No hay ningún
concepto nuevo: se trata de elegir bien entre lo que ya sabes y de no olvidar
los casos raros. Con dos horas debería bastarte.

Cada ejercicio va en su propia carpeta dentro de `src/`, de modo que el código
de un problema no se mezcle con el de otro, y `main.ts` los llama todos en
orden. Es la primera vez que repartes un trabajo pequeño en varios archivos:
fíjate en lo que se repite y en lo que cambia entre ellos.

## El proyecto

Si tu profesor te entrega el proyecto de arranque, ábrelo, ejecuta
`npm install` y pasa directamente a «Cómo se ejecuta». Si tienes que crearlo
tú, usa la plantilla de Vite para TypeScript:

```bash
npm create vite@latest repaso-01-02 -- --template vanilla-ts
cd repaso-01-02
npm install
```

La estructura final, una vez creadas las diez carpetas, es esta:

```text
repaso-01-02/
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
└── src/
    ├── ejercicio-01/
    │   └── index.ts
    ├── ejercicio-02/
    │   └── index.ts
    ├── ejercicio-03/
    │   └── index.ts
    ├── ejercicio-04/
    │   └── index.ts
    ├── ejercicio-05/
    │   └── index.ts
    ├── ejercicio-06/
    │   └── index.ts
    ├── ejercicio-07/
    │   └── index.ts
    ├── ejercicio-08/
    │   └── index.ts
    ├── ejercicio-09/
    │   └── index.ts
    ├── ejercicio-10/
    │   └── index.ts
    └── main.ts
```

### Qué se escribe en cada carpeta

En cada `index.ts` declaras los datos del ejercicio y la función que se pide.
Además exportas un punto de entrada llamado `ejercicioNN`, porque es lo único
que `main.ts` necesita importar. Así queda, por ejemplo, la carpeta del primer
ejercicio:

```ts
const lecturas = ['21.5', '19', '', '23.5', 'error', '20']

function analizarLecturas(lecturas: string[]): {
  validas: number
  descartadas: number
  media: string
} {
  // aquí va la lógica
  return { validas: 0, descartadas: 0, media: 'Sin datos' }
}

export function ejercicio01(): void {
  console.log(analizarLecturas(lecturas))
}
```

Cada carpeta es independiente: no importes datos de una a otra. Los modelos y
los catálogos se copian en el archivo donde hagan falta, aunque se repitan.

### El archivo `main.ts`

Sustituye el contenido de `src/main.ts` por este. Importa las diez funciones y
las ejecuta seguidas, con un separador para saber dónde empieza cada una:

```ts
import { ejercicio01 } from './ejercicio-01'
import { ejercicio02 } from './ejercicio-02'
import { ejercicio03 } from './ejercicio-03'
import { ejercicio04 } from './ejercicio-04'
import { ejercicio05 } from './ejercicio-05'
import { ejercicio06 } from './ejercicio-06'
import { ejercicio07 } from './ejercicio-07'
import { ejercicio08 } from './ejercicio-08'
import { ejercicio09 } from './ejercicio-09'
import { ejercicio10 } from './ejercicio-10'

const ejercicios: Array<() => void> = [
  ejercicio01,
  ejercicio02,
  ejercicio03,
  ejercicio04,
  ejercicio05,
  ejercicio06,
  ejercicio07,
  ejercicio08,
  ejercicio09,
  ejercicio10
]

for (let i = 0; i < ejercicios.length; i++) {
  console.log(`\n===== Ejercicio ${i + 1} =====`)
  ejercicios[i]()
}
```

### Cómo se ejecuta

El proyecto de arranque ya trae este script; si creaste el proyecto a mano,
añádelo dentro de `"scripts"` en `package.json`:

```json
"lanzar-relacion": "vite"
```

Después, desde la carpeta del proyecto:

```bash
npm run lanzar-relacion
```

Vite arranca el servidor y carga `src/main.ts` como módulo de entrada. Abre en
el navegador la dirección que aparece en la terminal, pulsa `F12` y entra en
**Consola**: allí verás los diez ejercicios uno detrás de otro. Si cambias un
archivo y guardas, la página se recarga sola.

Para comprobar los tipos sin abrir el navegador, ejecuta `npm run build`. Vite
transforma TypeScript, pero la comprobación completa de tipos la hace `tsc` (o
tu editor mientras escribes).

## Reglas de la relación

- **Teclea los identificadores a mano.** No copies y pegues el código de este
  documento en el editor: al arrastrar texto pueden colarse caracteres
  invisibles, y copiar no enseña a programar. Los nombres de las funciones y de
  los datos se escriben con el teclado.
- **Predice antes de ejecutar.** Anota lo que crees que va a salir y compáralo
  con la consola. La diferencia es la parte más útil del ejercicio.
- **No uses `reduce` ni `sort`.** Todavía no los hemos visto. Resuelve con
  bucles, `find`, `filter` o `map`.
- **Valida antes de calcular.** Convertir con `Number` no es validar: `NaN` e
  `Infinity` son números que hay que descartar a propósito.
- El uso de asistentes de IA durante la relación no está permitido. Si se
  detecta, la entrega no se corrige.

## Ejercicios

### 1. Lecturas del termómetro

Practicas conversión de tipos, validación, `for...of`, ternaria y acumuladores.

Un sensor ha dejado estas lecturas como texto. Algunas no son números:

```ts
const lecturas = ['21.5', '19', '', '23.5', 'error', '20']
```

Escribe una función que cuente las lecturas válidas, cuente las descartadas y
calcule la media:

```ts
function analizarLecturas(lecturas: string[]): {
  validas: number
  descartadas: number
  media: string
}
```

Ten en cuenta lo siguiente:

- Convierte con `Number` y descarta lo que no sea un número finito.
- La cadena vacía `''` también se descarta, aunque `Number('')` valga `0`.
- Muestra cada lectura válida con un ternario: `Caluroso` si es `22` o más,
  `Fresco` en caso contrario.
- Si no hay ninguna lectura válida, la media es `'Sin datos'`; no dividas entre
  cero.
- Presenta la media con un decimal usando `toFixed(1)`.

Con el array de arriba deben salir `4` válidas, `2` descartadas y media `'21.0'`.
Las etiquetas son `Fresco`, `Fresco`, `Caluroso` y `Fresco`.

Comprueba también `[]` (da `0`, `0` y `'Sin datos'`) y `['0']`, que sí es una
lectura válida aunque valga cero: su media es `'0.0'`.

### 2. Pares e impares

Practicas funciones, `for...of`, ternaria y objetos como resultado.

Parte de `const numeros = [7, 12, 0, -3, 8, 15, 4]` y escribe:

```ts
function contarPorParidad(numeros: number[]): {
  pares: number
  impares: number
}
```

Recorre el array y, con un ternario, incrementa el contador que toque. Recuerda
que el cero es par.

Con los números de arriba, `pares` vale `4` e `impares` vale `3`. Prueba además
`[]`, `[0]`, `[-4]` y `[-3]`: el cero y los negativos también se clasifican.

### 3. Resumen de stock

Practicas objetos, `for...in`, `Object.hasOwn`, acumulador y ternaria.

En el almacén hay estas existencias:

```ts
const stock: Record<string, number> = {
  teclados: 12,
  ratones: 0,
  monitores: 5,
  cables: 8
}
```

Queremos saber cuántas unidades hay en total y de cuántos productos no queda
ninguna:

```ts
function resumen​Stock(stock: Record<string, number>): {
  total: number
  sinStock: number
}
```

Recorre las claves con `for...in`, comprueba con `Object.hasOwn` que la clave es
del propio objeto y decide con un ternario si el valor es `0`.

Con el inventario de arriba, `total` vale `25` y `sinStock` vale `1` (solo los
ratones). Comprueba los casos límite: `{}` da `0` y `0`; `{ a: 0, b: 0 }` da
`0` y `2`.

### 4. Buscar un producto

Practicas array de objetos, `find`, ausencia y validación del resultado.

Copia este modelo y este catálogo:

```ts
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
```

Escribe:

```ts
function buscarProducto(catalogo: Producto[], id: number): Producto | null
```

Devuelve el producto o `null` si no existe. Antes de leer `nombre` o `precio`,
comprueba que lo has encontrado, y no recurras a una aserción `as Producto`.

El `id` 3 es el `Monitor`, de `180`; el `id` 99 no se encuentra; con `[]`
tampoco se encuentra nada.

### 5. Precio con descuento

Practicas funciones con validación, ternaria y arrays de casos.

Escribe:

```ts
function precioFinal(precio: number, descuento: number): number | null
```

Debe devolver `null` si algún valor no es finito, si el precio es negativo o si
el descuento se sale del rango `0`–`100`. En cualquier otro caso, devuelve el
precio ya rebajado. Ojo con el precio `0`, que es válido.

Comprueba los siguientes casos con un bucle y muestra, con un ternario, si el
resultado es un precio o unos datos inválidos:

```ts
const casos: Array<[number, number]> = [
  [80, 25],
  [0, 20],
  [80, 100],
  [-1, 10],
  [80, 120],
  [NaN, 10],
  [50, 0]
]
```

Los resultados, en orden, son `60`, `0`, `0`, `null`, `null`, `null` y `50`.

### 6. Suma y máximo de una matriz

Practicas bucles anidados, acumuladores y el caso sin datos.

Dada esta matriz de números:

```ts
const matriz = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9]
]
```

Escribe:

```ts
function analizarMatriz(matriz: number[][]): {
  suma: number
  maximo: number | null
}
```

Recórrela con dos bucles anidados. Si no hay ningún número, el máximo vale
`null`; no arranques el máximo en `0`, porque entonces el máximo de una lista de
negativos sería incorrecto.

Con la matriz de arriba, `suma` vale `45` y `maximo` vale `9`. Prueba `[]` y
`[[]]`: los dos dan `suma = 0` y `maximo = null`. Con `[[-5, -2], [-9]]` deben
salir `-16` y `-2`.

### 7. Etiquetas del catálogo

Practicas `filter`, `map` y plantillas de texto.

Reutiliza el tipo `Producto` y el array `productos` del ejercicio 4, copiados en
esta carpeta. Escribe:

```ts
function etiquetasDisponibles(catalogo: Producto[]): string[]
```

Debe devolver solo las etiquetas de los productos **no rebajados**, con este
formato: `3 · Monitor · 180 €`. Usa `filter` y después `map`.

El resultado con el catálogo es:

```ts
['1 · Teclado · 25 €', '3 · Monitor · 180 €', '5 · Webcam · 60 €']
```

Con `[]` devuelve `[]`. Explica por qué `map` por sí solo no sirve para quedarte
con los no rebajados.

### 8. Media de notas válidas

Practicas conversión, validación de rango y la guarda de la división entre cero.

Estas notas han llegado como texto; una de las entradas no es un número:

```ts
const entradas = ['7', '4.5', '9', '3', '5.5', 'hola']
```

Escribe:

```ts
function mediaNotas(entradas: string[]): {
  validas: number
  media: string | null
}
```

Convierte con `Number`, quédate solo con las finitas que estén entre `0` y `10`
y calcula la media. Si no hay ninguna válida, devuelve `media: null` en lugar de
dividir entre cero. La media se muestra con un decimal.

Con las entradas de arriba, `validas` vale `5` y `media` vale `'5.8'`. Comprueba
`[]` (da `0` y `null`), `['10', '0']` (da `2` y `'5.0'`) y `['11', '-1', 'x']`
(da `0` y `null`).

### 9. Rebajar sin mutar

Practicas actualización por identidad, spread, `map` y no mutación.

Reutiliza otra vez el tipo `Producto` y el array `productos` del ejercicio 4.
Escribe:

```ts
function rebajar(catalogo: Producto[], id: number): Producto[]
```

Debe devolver un array nuevo en el que solo cambia el producto con ese `id`: se
crea un objeto nuevo con `rebajado: true` y el precio reducido un `10 %`,
redondeado a dos decimales. Los demás productos se conservan tal cual. Si el
`id` no existe, devuelve el catálogo sin cambios.

Comprueba lo siguiente:

- Tras `rebajar(productos, 3)`, el monitor queda a `162` y con `rebajado: true`.
- En `productos`, el monitor sigue a `180` y con `rebajado: false`.
- `rebajar(productos, 99)` no altera ningún producto.

Explica qué se ha copiado y qué se sigue compartiendo entre el original y el
resultado.

### 10. Resumen de la cesta (integrador)

Practicas funciones, arrays de objetos, bucles o métodos, ternaria y cálculo
final.

Copia este modelo y esta cesta:

```ts
type Linea = {
  nombre: string
  unidades: number
  precio: number
}

const cesta: Linea[] = [
  { nombre: 'Teclado', unidades: 1, precio: 25 },
  { nombre: 'Monitor', unidades: 2, precio: 180 },
  { nombre: 'Cab‌le', unidades: 0, precio: 8 }
]
```

Escribe:

```ts
function resumenCesta(cesta: Linea[]): {
  base: number
  conIva: number
  pendientes: number
}
```

- `base` es la suma de `unidades * precio` de todas las líneas.
- `pendientes` cuenta las líneas con `unidades === 0`, usando un ternario.
- `conIva` aplica un `21 %` de IVA a la base.
- Muestra cada línea con la etiqueta `Pendiente` o `En cesta` según corresponda.

Con la cesta de arriba, `base` vale `385`, `conIva` vale `465.85` y `pendientes`
vale `1`. Con `[]` los tres valores son `0`. Vigila el redondeo al mostrar:
comprueba que `385 * 1.21` coincide con lo que aparece en la consola.

## Antes de entregar

1. `npm run lanzar-relacion` muestra los diez ejercicios en orden y sin errores.
2. `npm run build` termina sin errores de tipos.
3. Has probado al menos un caso límite por ejercicio: `[]`, un `0` o un dato
   inválido.
4. Cada función devuelve su resultado; usas `console.log` para mostrarlo, no
   para sustituir al `return`.
5. No has usado `reduce` ni `sort`, ni has modificado el catálogo original.
6. Sabes explicar, para cada ejercicio, qué devuelve la función y por qué
   elegiste esa forma de resolverlo.
