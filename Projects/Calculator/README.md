# Calculadora (SOLID + orientada a eventos)

Calculadora con las cuatro operaciones básicas (suma, resta, multiplicación,
división), control de todos los casos de error habituales (división entre
cero, operandos inválidos, operaciones no soportadas) y una arquitectura
basada en eventos y suscripciones.

## Ejecutar la demo

```bash
node Projects/Calculator/src/index.js
```

## Ejecutar los tests

```bash
npx jest Projects/Calculator
```

## Estructura

```
src/
  core/
    EventEmitter.js            Pub/Sub genérico (on/off/emit)
    Calculator.js               Orquesta validación + operación, emite eventos
    errors/                     Jerarquía de errores de dominio
      CalculatorError.js
      DivisionByZeroError.js
      InvalidOperandError.js
      UnsupportedOperationError.js
    operations/                 Una clase por operación (patrón Strategy)
      Operation.js               Interfaz común
      AddOperation.js
      SubtractOperation.js
      MultiplyOperation.js
      DivideOperation.js
      OperationRegistry.js        Registro/resolución de operaciones por símbolo
    validators/
      NumberValidator.js          Valida que un operando sea un número válido
  createCalculator.js           Composición: registra las operaciones básicas
  index.js                       Demo de uso con suscripciones a eventos
test/
  Calculator.test.js
```

## Principios SOLID aplicados

- **Responsabilidad única (S)**: cada clase hace una sola cosa
  (`NumberValidator` valida, `OperationRegistry` resuelve operaciones,
  cada `*Operation` calcula, `Calculator` orquesta, `EventEmitter` publica eventos).
- **Abierto/cerrado (O)**: para añadir una operación nueva (potencia, módulo...)
  se crea una clase que extiende `Operation` y se registra en
  `createCalculator.js`; no hace falta tocar `Calculator` ni las operaciones existentes.
- **Sustitución de Liskov (L)**: todas las operaciones extienden `Operation`
  e implementan `symbol`/`execute`, por lo que son intercambiables entre sí.
- **Segregación de interfaces (I)**: `Operation` expone el mínimo contrato
  necesario (`symbol`, `execute`), sin métodos que las implementaciones no necesiten.
- **Inversión de dependencias (D)**: `Calculator` depende de las abstracciones
  `OperationRegistry` y `NumberValidator`, inyectadas por constructor, no de
  implementaciones concretas.

## Arquitectura orientada a eventos

`Calculator` extiende `EventEmitter` y emite:

- `calculate` → antes de ejecutar la operación (`{ symbol, a, b }`)
- `result` → cálculo correcto (`{ symbol, a, b, result }`)
- `error` → cualquier error de dominio (`CalculatorError`)
- `error:<CODE>` → evento específico por tipo de error
  (`error:DIVISION_BY_ZERO`, `error:INVALID_OPERAND`, `error:UNSUPPORTED_OPERATION`)

Cualquier parte de la aplicación puede suscribirse (`calculator.on(evento, listener)`)
sin acoplarse a la lógica interna de cálculo, y desuscribirse usando la función
devuelta por `on()`.

## Casos de error controlados

| Caso                              | Error                        | Código                  |
|------------------------------------|-------------------------------|--------------------------|
| División entre cero                | `DivisionByZeroError`         | `DIVISION_BY_ZERO`       |
| Operando no numérico / NaN / Infinity | `InvalidOperandError`      | `INVALID_OPERAND`        |
| Símbolo de operación no registrado | `UnsupportedOperationError`   | `UNSUPPORTED_OPERATION`  |
