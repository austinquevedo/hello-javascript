const { CalculatorError } = require('./CalculatorError')

class UnknownOperationError extends CalculatorError {
    constructor(symbol) {
        super(`La operación "${symbol}" no está registrada`)
        this.symbol = symbol
    }
}

module.exports = { UnknownOperationError }
