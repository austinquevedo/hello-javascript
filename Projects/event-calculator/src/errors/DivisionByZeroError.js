const { CalculatorError } = require("./CalculatorError")

// Se lanza al intentar dividir o calcular el módulo entre cero
class DivisionByZeroError extends CalculatorError {
    constructor() {
        super("No es posible dividir entre 0")
    }
}

module.exports = { DivisionByZeroError }
