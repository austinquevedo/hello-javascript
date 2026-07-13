# Calculadora orientada a eventos (SOLID)

Calculadora con las operaciones básicas (suma, resta, multiplicación y
división) que controla los casos de error habituales (división entre 0,
operandos no numéricos y operaciones no soportadas) usando una arquitectura
orientada a eventos y suscripciones.

## Estructura

```
EventCalculator/
├── operations/
│   ├── Operation.js          # Clase base abstracta (contrato común)
│   ├── AddOperation.js
│   ├── SubtractOperation.js
│   ├── MultiplyOperation.js
│   ├── DivideOperation.js
│   └── OperationRegistry.js  # Registro/factoría de operaciones
├── errors/
│   ├── CalculatorError.js
│   ├── DivisionByZeroError.js
│   ├── InvalidOperandError.js
│   └── UnknownOperationError.js
├── subscribers/
│   ├── ConsoleLogger.js       # Suscriptor: log por consola
│   └── HistoryTracker.js      # Suscriptor: historial de resultados
├── Calculator.js              # Orquestador, extiende EventEmitter
├── index.js                   # Ejemplo de uso
└── Calculator.test.js
```

## Arquitectura orientada a eventos

`Calculator` extiende `EventEmitter` y emite tres eventos por cada operación:

- `operation:start` — antes de ejecutar el cálculo.
- `operation:success` — cuando el resultado se calculó correctamente.
- `operation:error` — cuando falla la validación o el cálculo.

Cualquier número de suscriptores (`ConsoleLogger`, `HistoryTracker`, o
cualquiera que se añada) puede reaccionar a estos eventos con `.on(...)` sin
que `Calculator` necesite conocer su existencia.

## Principios SOLID aplicados

- **S — Single Responsibility**: `Calculator` solo valida y orquesta; cada
  operación (`AddOperation`, `DivideOperation`, ...) sabe únicamente cómo
  calcularse a sí misma; cada suscriptor tiene una única responsabilidad
  (loguear, guardar historial).
- **O — Open/Closed**: para añadir una operación nueva (potencia, módulo...)
  basta con crear una clase que extienda `Operation` y registrarla en
  `OperationRegistry.register(...)`, sin tocar `Calculator`.
- **L — Liskov Substitution**: cualquier subclase de `Operation` puede
  usarse donde se espera una `Operation`, ya que todas cumplen el mismo
  contrato `execute(a, b)`.
- **I — Interface Segregation**: `Operation` expone el mínimo método
  necesario (`execute`), sin obligar a las operaciones a implementar nada
  que no usen.
- **D — Dependency Inversion**: `Calculator` depende de la abstracción
  `OperationRegistry` (que a su vez expone operaciones a través de
  `Operation`), no de clases concretas. El registro se puede inyectar por
  constructor para facilitar tests o extensiones.

## Casos de error controlados

- División entre 0 → `DivisionByZeroError`.
- Operando no numérico o `NaN` → `InvalidOperandError`.
- Operación no registrada → `UnknownOperationError`.

Todos heredan de `CalculatorError`, por lo que se pueden capturar de forma
genérica con `instanceof CalculatorError` o de forma específica según el
caso.

## Uso

```js
const Calculator = require('./Calculator');
const ConsoleLogger = require('./subscribers/ConsoleLogger');
const HistoryTracker = require('./subscribers/HistoryTracker');

const calculator = new Calculator();
new ConsoleLogger(calculator);
const history = new HistoryTracker(calculator);

calculator.calculate('add', 2, 3);       // 5
calculator.calculate('divide', 10, 0);   // lanza DivisionByZeroError
```

Ejecutar el ejemplo:

```
node Projects/EventCalculator/index.js
```

Ejecutar los tests:

```
npx jest Projects/EventCalculator
```
