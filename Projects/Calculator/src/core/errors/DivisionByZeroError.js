const CalculatorError = require("./CalculatorError")

class DivisionByZeroError extends CalculatorError {

    constructor() {
        super("No se puede dividir entre cero", "DIVISION_BY_ZERO")
    }
}

module.exports = DivisionByZeroError
