/*
Errores personalizados de la calculadora.
Cada caso de error tiene su propia clase para permitir un manejo específico
mediante "instanceof" por parte de quien consuma la calculadora.
*/

class CalculatorError extends Error {
    constructor(message) {
        super(message)
        this.name = this.constructor.name
    }
}

class InvalidOperandError extends CalculatorError {
    constructor(operand) {
        super(`Operando inválido: "${operand}". Se esperaba un número finito.`)
        this.operand = operand
    }
}

class UnknownOperationError extends CalculatorError {
    constructor(symbol) {
        super(`Operación desconocida: "${symbol}".`)
        this.symbol = symbol
    }
}

class DivisionByZeroError extends CalculatorError {
    constructor() {
        super("No es posible dividir entre 0.")
    }
}

module.exports = {
    CalculatorError,
    InvalidOperandError,
    UnknownOperationError,
    DivisionByZeroError,
}
