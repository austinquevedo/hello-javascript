const EventEmitter = require("./EventEmitter")
const OperationRegistry = require("./operations/OperationRegistry")
const NumberValidator = require("./validators/NumberValidator")
const CalculatorError = require("./errors/CalculatorError")

/*
Calculator

Orquesta el cálculo delegando la validación en NumberValidator y la
resolución/ejecución de la operación en OperationRegistry (inversión de
dependencias: ambas colaboraciones se inyectan por constructor, así que
la Calculator no depende de implementaciones concretas).

Es también un emisor de eventos: en lugar de que quien la use dependa
únicamente del valor de retorno, se suscribe a eventos del ciclo de
vida del cálculo ("calculate", "result", "error"), permitiendo añadir
comportamiento (loguear, refrescar una UI, etc.) sin tocar esta clase.
*/

class Calculator extends EventEmitter {

    constructor({
        operationRegistry = new OperationRegistry(),
        validator = new NumberValidator(),
    } = {}) {
        super()
        this.operationRegistry = operationRegistry
        this.validator = validator
    }

    calculate(symbol, a, b) {
        this.emit("calculate", { symbol, a, b })

        try {
            this.validator.assertIsValid(a)
            this.validator.assertIsValid(b)

            const operation = this.operationRegistry.resolve(symbol)
            const result = operation.execute(a, b)

            this.emit("result", { symbol, a, b, result })
            return result

        } catch (error) {
            if (error instanceof CalculatorError) {
                this.emit("error", error)
                this.emit(`error:${error.code}`, error)
                throw error
            }

            // Error inesperado (no de dominio): se relanza sin envolver
            throw error
        }
    }
}

module.exports = Calculator
