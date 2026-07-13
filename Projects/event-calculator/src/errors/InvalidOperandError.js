const { CalculatorError } = require("./CalculatorError")

// Se lanza cuando un operando no es un número finito utilizable
class InvalidOperandError extends CalculatorError {
    constructor(value) {
        super(`Operando inválido: ${JSON.stringify(value)}. Se espera un número finito`)
        this.value = value
    }
}

module.exports = { InvalidOperandError }
