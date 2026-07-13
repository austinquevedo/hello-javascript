# Calculadora (SOLID + orientada a eventos)

Calculadora con las operaciones básicas (suma, resta, multiplicación,
división, módulo, potencia), control de todos los casos de error habituales
(división/módulo entre cero, operandos inválidos, operador no soportado,
desbordamiento) y una arquitectura orientada a eventos con suscripciones.

## Estructura

- `errors.js` — jerarquía de errores propios (`DivisionByZeroError`,
  `InvalidOperandError`, `UnsupportedOperationError`, `OverflowError`).
- `operations.js` — cada operación es una clase que implementa la interfaz
  `Operation` (`symbol` + `execute`). Añadir una operación nueva no requiere
  tocar el resto del código (principio abierto/cerrado).
- `OperationRegistry.js` — registro/resolución de operaciones por símbolo.
- `Calculator.js` — motor de cálculo. Extiende `EventEmitter` y emite
  `calculate:before`, `calculate:success`, `calculate:error` y
  `operation:registered`. Depende de `OperationRegistry` como abstracción,
  no de operaciones concretas (inversión de dependencias).
- `subscribers.js` — suscriptores desacoplados (`ConsoleLoggerSubscriber`,
  `HistorySubscriber`) que reaccionan a los eventos sin que `Calculator`
  sepa que existen.
- `index.js` — demo que compone todas las piezas.
- `Calculator.test.js` — pruebas unitarias (operaciones, errores y eventos).

## Uso

```js
const { Calculator } = require("./Calculator")
const { AddOperation, DivideOperation } = require("./operations")

const calculator = new Calculator()
    .registerOperation(new AddOperation())
    .registerOperation(new DivideOperation())

calculator.on("calculate:success", ({ a, symbol, b, result }) => {
    console.log(`${a} ${symbol} ${b} = ${result}`)
})

calculator.on("calculate:error", ({ error }) => {
    console.error(error.message)
})

calculator.calculate(10, "/", 0) // emite calculate:error y lanza DivisionByZeroError
```

## Ejecutar

```bash
node Calculator/index.js
npx jest Calculator/Calculator.test.js
```
