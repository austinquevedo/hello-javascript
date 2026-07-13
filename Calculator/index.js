/*
Demo: composición de todas las piezas (inyección de dependencias manual).
*/

const { Calculator } = require("./Calculator")
const {
    AddOperation,
    SubtractOperation,
    MultiplyOperation,
    DivideOperation,
    ModuloOperation,
    PowerOperation,
} = require("./operations")
const { ConsoleLoggerSubscriber, HistorySubscriber } = require("./subscribers")

const calculator = new Calculator()

calculator
    .registerOperation(new AddOperation())
    .registerOperation(new SubtractOperation())
    .registerOperation(new MultiplyOperation())
    .registerOperation(new DivideOperation())
    .registerOperation(new ModuloOperation())
    .registerOperation(new PowerOperation())

new ConsoleLoggerSubscriber(calculator)
const historySubscriber = new HistorySubscriber(calculator)

calculator.calculate(10, "+", 5)
calculator.calculate(10, "-", 5)
calculator.calculate(10, "*", 5)
calculator.calculate(10, "/", 5)
calculator.calculate(10, "%", 3)
calculator.calculate(2, "^", 8)

// Casos de error controlados: se emiten por evento y también se pueden
// capturar de forma síncrona con try/catch si el llamador lo necesita.
for (const [a, symbol, b] of [
    [10, "/", 0],
    [10, "%", 0],
    [10, "?", 5],
    ["a", "+", 5],
    [5, "+", NaN],
]) {
    try {
        calculator.calculate(a, symbol, b)
    } catch (error) {
        // Ya notificado al ConsoleLoggerSubscriber vía evento "calculate:error".
    }
}

console.log("\nHistorial de operaciones exitosas:")
console.log(historySubscriber.history)
