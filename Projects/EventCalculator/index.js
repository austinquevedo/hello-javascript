/*
Demo de la calculadora orientada a eventos.
Ejecutar con: node Projects/EventCalculator/index.js
*/

const { Calculator } = require("./src/Calculator")
const { ModuloOperation, PowerOperation } = require("./src/operations/BasicOperations")
const { ConsoleLogger } = require("./src/subscribers/ConsoleLogger")
const { HistoryLogger } = require("./src/subscribers/HistoryLogger")

const calculator = new Calculator()

// Extensión sin modificar Calculator (Open/Closed)
calculator.registerOperation(new ModuloOperation())
calculator.registerOperation(new PowerOperation())

// Suscriptores desacoplados (arquetipo orientado a eventos)
new ConsoleLogger().subscribeTo(calculator)
const historyLogger = new HistoryLogger().subscribeTo(calculator)

calculator.calculate("+", 4, 6)
calculator.calculate("-", 10, 3)
calculator.calculate("*", 7, 8)
calculator.calculate("/", 20, 5)
calculator.calculate("%", 10, 3)
calculator.calculate("^", 2, 10)

try {
    calculator.calculate("/", 5, 0)
} catch (error) {
    console.error(`Capturado: ${error.name} - ${error.message}`)
}

try {
    calculator.calculate("/", 5, "a")
} catch (error) {
    console.error(`Capturado: ${error.name} - ${error.message}`)
}

try {
    calculator.calculate("$", 5, 2)
} catch (error) {
    console.error(`Capturado: ${error.name} - ${error.message}`)
}

console.log("\nHistorial:")
console.table(historyLogger.entries)
