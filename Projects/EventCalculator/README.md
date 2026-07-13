# Calculadora orientada a eventos (SOLID)

Calculadora con las operaciones básicas (`+`, `-`, `*`, `/`), manejo de todos
los casos de error (división entre 0, operandos inválidos, operación
desconocida) y una arquitectura orientada a eventos y suscripciones.

## Ejecutar

```bash
node Projects/EventCalculator/index.js
npx jest Projects/EventCalculator
```

## Estructura

```
src/
  errors/CalculatorErrors.js      Errores personalizados (uno por caso)
  events/EventEmitter.js          Emisor de eventos (pub/sub)
  operations/Operation.js         Contrato que cumple toda operación
  operations/BasicOperations.js   Suma, resta, multiplicación, división, módulo, potencia
  operations/OperationRegistry.js Registro/resolución de operaciones por símbolo
  validation/InputValidator.js    Validación de operandos
  Calculator.js                   Orquesta validación + operación y emite eventos
  subscribers/HistoryLogger.js    Suscriptor: guarda historial de cálculos
  subscribers/ConsoleLogger.js    Suscriptor: imprime cada cálculo
test/Calculator.test.js
index.js                          Demo de uso
```

## Principios SOLID aplicados

- **S**ingle Responsibility: cada clase tiene una única razón de cambio
  (validar, resolver una operación, registrar operaciones, emitir eventos...).
- **O**pen/Closed: se añaden operaciones nuevas (`ModuloOperation`,
  `PowerOperation`) creando una clase que extiende `Operation` y
  registrándola, sin tocar `Calculator`.
- **L**iskov Substitution: cualquier `Operation` es intercambiable porque
  todas cumplen el mismo contrato (`symbol`, `execute(a, b)`).
- **I**nterface Segregation: `Operation` solo exige lo mínimo (símbolo y
  ejecución); los suscriptores solo implementan `subscribeTo`.
- **D**ependency Inversion: `Calculator` recibe `OperationRegistry` e
  `InputValidator` por constructor (inyección de dependencias), en vez de
  crear sus propias dependencias concretas.

## Arquitectura orientada a eventos

`Calculator` no conoce a sus consumidores. Emite eventos de su ciclo de vida
(`calculation:requested`, `calculation:succeeded`, `calculation:failed`,
`operation:registered`) a través de un `EventEmitter` interno, y cualquier
suscriptor (`HistoryLogger`, `ConsoleLogger` o uno nuevo) se conecta mediante
`calculator.on(evento, handler)` sin acoplarse a su implementación interna.

## Casos de error controlados

| Caso                                   | Error                  |
|-----------------------------------------|------------------------|
| División (o módulo) entre 0            | `DivisionByZeroError`  |
| Operando no numérico, `NaN` o infinito | `InvalidOperandError`  |
| Símbolo de operación no registrado     | `UnknownOperationError`|
