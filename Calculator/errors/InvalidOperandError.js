const { CalculatorError } = require('./CalculatorError')

class InvalidOperandError extends CalculatorError {
    constructor(value) {
        super(`El operando "${value}" no es un número válido`)
        this.value = value
    }
}

module.exports = { InvalidOperandError }
