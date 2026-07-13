/*
Calculadora con operaciones básicas.
Arquitectura SOLID orientada a eventos y suscripciones.

Ejecución: node index.js
*/

const { Calculator } = require("./src/Calculator")
const { OperationRegistry } = require("./src/OperationRegistry")
const { AdditionOperation } = require("./src/operations/AdditionOperation")
const { SubtractionOperation } = require("./src/operations/SubtractionOperation")
const { MultiplicationOperation } = require("./src/operations/MultiplicationOperation")
const { DivisionOperation } = require("./src/operations/DivisionOperation")
const { ConsoleLogger } = require("./src/subscribers/ConsoleLogger")
const { HistoryTracker } = require("./src/subscribers/HistoryTracker")

// 1. Se registran las operaciones disponibles (Abierto/Cerrado: añadir una
//    operación nueva no requiere tocar Calculator ni las ya existentes)
const registry = new OperationRegistry()
    .register(new AdditionOperation())
    .register(new SubtractionOperation())
    .register(new MultiplicationOperation())
    .register(new DivisionOperation())

// 2. Se crea la calculadora inyectándole el registro (Inversión de dependencias)
const calculator = new Calculator(registry)

// 3. Los suscriptores se enganchan a los eventos de la calculadora sin que
//    esta los conozca (Observer / pub-sub)
const logger = new ConsoleLogger(calculator)
const history = new HistoryTracker(calculator)

// 4. Uso de la calculadora
calculator.calculate(6, "+", 3)
calculator.calculate(10, "-", 4)
calculator.calculate(7, "*", 8)
calculator.calculate(20, "/", 5)

try {
    calculator.calculate(5, "/", 0)
} catch {
    // El error ya fue notificado mediante el evento "calculate:error"
}

try {
    calculator.calculate(5, "%", 2)
} catch {
    // Operador no registrado
}

try {
    calculator.calculate("5", "+", 2)
} catch {
    // Operando inválido
}

console.log("\nHistorial de operaciones correctas:")
console.log(history.entries)

logger.unsubscribe()
history.unsubscribe()
