/*
CalculatorError

Clase base para todos los errores de dominio de la calculadora.
Permite distinguir los errores esperados (de negocio) de errores
inesperados del sistema, y que quien consuma la calculadora pueda
capturarlos todos con un único "instanceof CalculatorError".
*/

class CalculatorError extends Error {

    constructor(message, code) {
        super(message)
        this.name = this.constructor.name
        this.code = code
    }
}

module.exports = CalculatorError
