/*
Jerarquía de errores propios de la calculadora.
Permite distinguir cada caso de fallo con `instanceof` o `error.name`.
*/

class CalculatorError extends Error {
    constructor(message) {
        super(message)
        this.name = this.constructor.name
    }
}

class InvalidOperandError extends CalculatorError {
    constructor(value) {
        super(`Operando inválido: "${value}". Se esperaba un número finito.`)
        this.value = value
    }
}

class DivisionByZeroError extends CalculatorError {
    constructor() {
        super("No se puede dividir entre cero.")
    }
}

class UnsupportedOperationError extends CalculatorError {
    constructor(symbol) {
        super(`Operación no soportada: "${symbol}".`)
        this.symbol = symbol
    }
}

class OverflowError extends CalculatorError {
    constructor() {
        super("El resultado excede los límites numéricos representables.")
    }
}

module.exports = {
    CalculatorError,
    InvalidOperandError,
    DivisionByZeroError,
    UnsupportedOperationError,
    OverflowError,
}
