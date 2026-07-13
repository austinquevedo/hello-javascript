/*
Motor de la calculadora, orientado a eventos: extiende EventEmitter y
notifica cada cálculo (éxito o error) a quien esté suscrito, sin acoplarse
a lo que hagan esos suscriptores (logging, historial, UI, etc.).

Depende de la abstracción OperationRegistry, no de operaciones concretas (DIP).
*/

const EventEmitter = require("events")
const OperationRegistry = require("./OperationRegistry")
const { InvalidOperandError, UnsupportedOperationError, OverflowError } = require("./errors")

const CalculatorEvents = Object.freeze({
    BEFORE_CALCULATE: "calculate:before",
    SUCCESS: "calculate:success",
    ERROR: "calculate:error",
    OPERATION_REGISTERED: "operation:registered",
})

class Calculator extends EventEmitter {
    #registry

    constructor(registry = new OperationRegistry()) {
        super()
        this.#registry = registry
    }

    registerOperation(operation) {
        this.#registry.register(operation)
        this.emit(CalculatorEvents.OPERATION_REGISTERED, operation.symbol)
        return this
    }

    get availableOperations() {
        return this.#registry.availableOperations
    }

    #validateOperand(value) {
        if (typeof value !== "number" || Number.isNaN(value) || !Number.isFinite(value)) {
            throw new InvalidOperandError(value)
        }
    }

    calculate(a, symbol, b) {
        this.emit(CalculatorEvents.BEFORE_CALCULATE, { a, symbol, b })

        try {
            this.#validateOperand(a)
            this.#validateOperand(b)

            const operation = this.#registry.resolve(symbol)
            if (!operation) throw new UnsupportedOperationError(symbol)

            const result = operation.execute(a, b)
            if (!Number.isFinite(result)) throw new OverflowError()

            const payload = { a, symbol, b, result }
            this.emit(CalculatorEvents.SUCCESS, payload)
            return result
        } catch (error) {
            this.emit(CalculatorEvents.ERROR, { a, symbol, b, error })
            throw error
        }
    }
}

module.exports = { Calculator, CalculatorEvents }
