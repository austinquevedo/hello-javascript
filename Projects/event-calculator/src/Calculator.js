const { EventEmitter } = require("./events/EventEmitter")
const { InvalidOperandError } = require("./errors/InvalidOperandError")

const EVENTS = {
    CALCULATE_START: "calculate:start",
    CALCULATE_SUCCESS: "calculate:success",
    CALCULATE_ERROR: "calculate:error",
}

/*
Calculator
Orquesta el cálculo emitiendo eventos en cada fase (Single Responsibility:
solo coordina, no conoce la lógica de cada operación ni de los suscriptores).
Depende de la abstracción OperationRegistry, no de las operaciones concretas
(Inversión de dependencias), por lo que se le puede inyectar cualquier
registro de operaciones.
*/
class Calculator extends EventEmitter {
    #registry

    constructor(registry) {
        super()
        this.#registry = registry
    }

    #assertValidOperand(value) {
        if (typeof value !== "number" || Number.isNaN(value) || !Number.isFinite(value)) {
            throw new InvalidOperandError(value)
        }
    }

    calculate(a, symbol, b) {
        this.emit(EVENTS.CALCULATE_START, { a, symbol, b })

        try {
            this.#assertValidOperand(a)
            this.#assertValidOperand(b)

            const operation = this.#registry.resolve(symbol)
            const result = operation.execute(a, b)

            this.emit(EVENTS.CALCULATE_SUCCESS, { a, symbol, b, result })
            return result
        } catch (error) {
            this.emit(EVENTS.CALCULATE_ERROR, { a, symbol, b, error })
            throw error
        }
    }
}

module.exports = { Calculator, EVENTS }
