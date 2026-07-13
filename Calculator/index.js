const { Calculator } = require('./Calculator')
const { OperationRegistry } = require('./OperationRegistry')
const { ConsoleLogger } = require('./subscribers/ConsoleLogger')
const { AddOperation } = require('./operations/AddOperation')
const { SubtractOperation } = require('./operations/SubtractOperation')
const { MultiplyOperation } = require('./operations/MultiplyOperation')
const { DivideOperation } = require('./operations/DivideOperation')

const registry = new OperationRegistry()
    .register(new AddOperation())
    .register(new SubtractOperation())
    .register(new MultiplyOperation())
    .register(new DivideOperation())

const calculator = new Calculator(registry)

new ConsoleLogger(calculator)

calculator.calculate('+', 5, 3)
calculator.calculate('-', 10, 4)
calculator.calculate('*', 6, 7)
calculator.calculate('/', 20, 4)

try {
    calculator.calculate('/', 8, 0)
} catch {
    // El suscriptor ConsoleLogger ya notificó el error a través del evento "calculation:failed"
}

try {
    calculator.calculate('%', 5, 2)
} catch {
    // Operación no registrada
}

try {
    calculator.calculate('+', 'a', 2)
} catch {
    // Operando inválido
}
