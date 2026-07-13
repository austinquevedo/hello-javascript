# Calculadora SOLID orientada a eventos

Calculadora con las operaciones básicas (suma, resta, multiplicación y división), construida con
principios SOLID y una arquitectura orientada a eventos/suscripciones (pub/sub) sobre `EventEmitter`
de Node.js.

## Estructura

```
Calculator/
├── Calculator.js            # Orquestador: emite eventos y delega en OperationRegistry
├── OperationRegistry.js      # Registro de operaciones (permite extender sin modificar)
├── operations/
│   ├── Operation.js          # Interfaz/clase base común a toda operación
│   ├── AddOperation.js
│   ├── SubtractOperation.js
│   ├── MultiplyOperation.js
│   └── DivideOperation.js
├── errors/
│   ├── CalculatorError.js        # Error base
│   ├── DivisionByZeroError.js
│   ├── InvalidOperandError.js
│   └── UnknownOperationError.js
├── subscribers/
│   └── ConsoleLogger.js       # Ejemplo de suscriptor a los eventos de la calculadora
├── index.js                  # Demo de uso
└── Calculator.test.js         # Tests con Jest
```

## Principios SOLID aplicados

- **SRP (Responsabilidad única):** cada operación (`AddOperation`, `DivideOperation`...) solo sabe
  ejecutar su propia lógica; `Calculator` solo orquesta y emite eventos; `OperationRegistry` solo
  gestiona el catálogo de operaciones disponibles.
- **OCP (Abierto/cerrado):** se pueden añadir operaciones nuevas (potencia, módulo...) creando una
  clase que extienda `Operation` y registrándola, sin tocar `Calculator` ni las operaciones
  existentes (ver test "Principio abierto/cerrado").
- **LSP (Sustitución de Liskov):** cualquier subclase de `Operation` puede usarse allí donde se
  espera una `Operation`, porque todas cumplen el mismo contrato (`symbol`, `execute(a, b)`).
- **ISP (Segregación de interfaces):** `Operation` expone únicamente lo que un consumidor
  necesita (`symbol` y `execute`), sin métodos que las operaciones no vayan a usar.
- **DIP (Inversión de dependencias):** `Calculator` depende de la abstracción `OperationRegistry`
  (inyectada por constructor), no de las operaciones concretas.

## Arquitectura orientada a eventos

`Calculator` extiende `EventEmitter` y emite tres eventos por cada cálculo:

- `calculation:requested` — antes de ejecutar la operación.
- `calculation:succeeded` — con el resultado, si todo fue bien.
- `calculation:failed` — con el error, si algo falló.

Cualquier número de suscriptores (logging, UI, métricas...) puede escuchar estos eventos con
`calculator.on(evento, handler)` sin acoplarse a la lógica interna de cálculo. `subscribers/ConsoleLogger.js`
es un ejemplo de suscriptor independiente.

## Control de errores

- **División entre cero** → `DivisionByZeroError`.
- **Operando no numérico / NaN / Infinity** → `InvalidOperandError`.
- **Operación no registrada** (por ejemplo `%`) → `UnknownOperationError`.

Todos los errores heredan de `CalculatorError` y, además de lanzarse (`throw`), se notifican a los
suscriptores a través del evento `calculation:failed`.

## Uso

```bash
node Calculator/index.js
```

## Tests

```bash
npm install
npm test
```
