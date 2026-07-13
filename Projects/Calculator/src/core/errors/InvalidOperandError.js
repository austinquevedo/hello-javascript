const CalculatorError = require("./CalculatorError")

class InvalidOperandError extends CalculatorError {

    constructor(operand) {
        super(`El operando "${operand}" no es un número válido`, "INVALID_OPERAND")
        this.operand = operand
    }
}

module.exports = InvalidOperandError
