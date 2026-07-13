const { CalculatorError } = require("./CalculatorError")

// Se lanza cuando se solicita un operador que no está registrado
class UnsupportedOperationError extends CalculatorError {
    constructor(symbol) {
        super(`Operación no soportada: "${symbol}"`)
        this.symbol = symbol
    }
}

module.exports = { UnsupportedOperationError }
