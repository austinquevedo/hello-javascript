/*
Error base de la calculadora.
Todos los errores propios de la aplicación heredan de esta clase, lo que
permite distinguirlos de errores inesperados con un simple `instanceof`.
*/

class CalculatorError extends Error {
    constructor(message) {
        super(message)
        this.name = this.constructor.name
    }
}

module.exports = { CalculatorError }
