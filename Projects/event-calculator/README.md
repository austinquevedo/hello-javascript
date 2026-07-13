# Calculadora SOLID orientada a eventos

Calculadora con las operaciones básicas (suma, resta, multiplicación y
división) construida en JavaScript puro, aplicando principios **SOLID** y
una arquitectura **orientada a eventos y suscripciones** (patrón
Observer / pub-sub).

## Estructura

```
event-calculator/
├── index.js                          # Composition root: conecta todas las piezas
├── src/
│   ├── Calculator.js                 # Orquesta el cálculo y emite eventos
│   ├── OperationRegistry.js          # Catálogo de operaciones (Abierto/Cerrado)
│   ├── events/
│   │   └── EventEmitter.js           # Publicador/suscriptor mínimo
│   ├── operations/
│   │   ├── Operation.js              # Interfaz común de toda operación
│   │   ├── AdditionOperation.js
│   │   ├── SubtractionOperation.js
│   │   ├── MultiplicationOperation.js
│   │   └── DivisionOperation.js
│   ├── errors/
│   │   ├── CalculatorError.js        # Error base de la aplicación
│   │   ├── DivisionByZeroError.js
│   │   ├── InvalidOperandError.js
│   │   └── UnsupportedOperationError.js
│   └── subscribers/
│       ├── ConsoleLogger.js          # Suscriptor: imprime cada cálculo
│       └── HistoryTracker.js         # Suscriptor: guarda historial
└── test/
    └── Calculator.test.js
```

## Principios SOLID aplicados

- **S — Responsabilidad única**: cada clase hace una sola cosa.
  `Calculator` coordina, cada `*Operation` calcula, cada suscriptor
  reacciona a eventos, y cada error describe un único caso.
- **O — Abierto/Cerrado**: añadir una operación nueva (potencia, módulo...)
  solo requiere crear una clase que implemente `Operation` y registrarla en
  `OperationRegistry`. `Calculator` no se modifica. Lo mismo ocurre con los
  suscriptores: se pueden añadir nuevos sin tocar `Calculator`.
- **L — Sustitución de Liskov**: cualquier `Operation` puede sustituir a
  otra sin romper `Calculator`, ya que todas cumplen el mismo contrato
  (`symbol` y `execute(a, b)`).
- **I — Segregación de interfaces**: `Operation` expone únicamente lo que
  una operación necesita, sin métodos innecesarios.
- **D — Inversión de dependencias**: `Calculator` depende de la abstracción
  `OperationRegistry`/`Operation`, no de las operaciones concretas. Estas se
  le inyectan por constructor.

## Arquitectura orientada a eventos

`Calculator` extiende `EventEmitter` y emite tres eventos por cada cálculo:

| Evento              | Cuándo se emite                              |
|----------------------|-----------------------------------------------|
| `calculate:start`   | Antes de validar y ejecutar la operación      |
| `calculate:success` | Cuando el resultado se calcula correctamente  |
| `calculate:error`   | Cuando se produce cualquier error controlado  |

Los suscriptores (`ConsoleLogger`, `HistoryTracker`) se registran con
`calculator.on(evento, listener)`, que devuelve una función para darse de
baja (`unsubscribe()`), sin que `Calculator` conozca su existencia. Esto
permite añadir o quitar comportamiento (logging, historial, notificaciones,
una futura interfaz gráfica...) sin modificar la lógica de cálculo.

## Casos de error controlados

- **División entre 0** → `DivisionByZeroError`
- **Operando no numérico, `NaN` o `Infinity`** → `InvalidOperandError`
- **Operador no registrado** (ej. `%` si no se ha registrado) →
  `UnsupportedOperationError`

Todos heredan de `CalculatorError`, por lo que se pueden capturar de forma
genérica o específica según el caso.

## Uso

```js
const { Calculator } = require("./src/Calculator")
const { OperationRegistry } = require("./src/OperationRegistry")
const { AdditionOperation } = require("./src/operations/AdditionOperation")

const registry = new OperationRegistry().register(new AdditionOperation())
const calculator = new Calculator(registry)

calculator.on("calculate:success", ({ result }) => console.log(result))

calculator.calculate(2, "+", 3) // 5
```

## Ejecutar

```bash
node Projects/event-calculator/index.js   # demo por consola
npx jest Projects/event-calculator        # tests
```
