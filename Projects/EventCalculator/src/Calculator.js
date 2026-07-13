/*
Calculadora orientada a eventos.

Depende de abstracciones (OperationRegistry, InputValidator) recibidas por
constructor en lugar de crearlas ella misma (Dependency Inversion), y expone
su ciclo de vida a través de eventos para que cualquier suscriptor
(historial, logs, UI, métricas...) pueda reaccionar sin acoplarse a ella.

Eventos emitidos:
  - "calculation:requested" { symbol, a, b }
  - "calculation:succeeded" { symbol, a, b, result }
  - "calculation:failed"    { symbol, a, b, error }
  - "operation:registered"  { symbol }
*/

const { EventEmitter } = require("./events/EventEmitter")
const { OperationRegistry } = require("./operations/OperationRegistry")
const { InputValidator } = require("./validation/InputValidator")
const {
    AdditionOperation,
    SubtractionOperation,
    MultiplicationOperation,
    DivisionOperation,
} = require("./operations/BasicOperations")

function createDefaultOperationRegistry() {
    return new OperationRegistry([
        new AdditionOperation(),
        new SubtractionOperation(),
        new MultiplicationOperation(),
        new DivisionOperation(),
    ])
}

class Calculator {
    #operationRegistry
    #inputValidator
    #eventEmitter = new EventEmitter()

    constructor({
        operationRegistry = createDefaultOperationRegistry(),
        inputValidator = new InputValidator(),
    } = {}) {
        this.#operationRegistry = operationRegistry
        this.#inputValidator = inputValidator
    }

    registerOperation(operation) {
        this.#operationRegistry.register(operation)
        this.#eventEmitter.emit("operation:registered", { symbol: operation.symbol })

        return this
    }

    get availableOperations() {
        return this.#operationRegistry.availableSymbols
    }

    on(eventName, handler) {
        return this.#eventEmitter.on(eventName, handler)
    }

    off(eventName, handler) {
        this.#eventEmitter.off(eventName, handler)
    }

    calculate(symbol, a, b) {
        this.#eventEmitter.emit("calculation:requested", { symbol, a, b })

        try {
            this.#inputValidator.assertValidOperands(a, b)

            const operation = this.#operationRegistry.resolve(symbol)
            const result = operation.execute(a, b)

            this.#eventEmitter.emit("calculation:succeeded", { symbol, a, b, result })

            return result
        } catch (error) {
            this.#eventEmitter.emit("calculation:failed", { symbol, a, b, error })
            throw error
        }
    }
}

module.exports = { Calculator, createDefaultOperationRegistry }
