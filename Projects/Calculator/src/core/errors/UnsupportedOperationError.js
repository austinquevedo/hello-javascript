const CalculatorError = require("./CalculatorError")

class UnsupportedOperationError extends CalculatorError {

    constructor(symbol) {
        super(`La operación "${symbol}" no está soportada`, "UNSUPPORTED_OPERATION")
        this.symbol = symbol
    }
}

module.exports = UnsupportedOperationError
