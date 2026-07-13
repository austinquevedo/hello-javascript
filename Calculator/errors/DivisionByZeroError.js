const { CalculatorError } = require('./CalculatorError')

class DivisionByZeroError extends CalculatorError {
    constructor() {
        super('No se puede dividir entre cero')
    }
}

module.exports = { DivisionByZeroError }
