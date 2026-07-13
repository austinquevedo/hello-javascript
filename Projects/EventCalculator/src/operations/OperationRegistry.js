/*
Registro de operaciones disponibles.
La calculadora depende de esta abstracción (Dependency Inversion) en lugar de
conocer directamente las clases concretas de cada operación.
*/

const { Operation } = require("./Operation")
const { UnknownOperationError } = require("../errors/CalculatorErrors")

class OperationRegistry {
    #operations = new Map()

    constructor(operations = []) {
        operations.forEach((operation) => this.register(operation))
    }

    register(operation) {
        if (!(operation instanceof Operation)) {
            throw new TypeError("Solo se pueden registrar instancias de Operation.")
        }

        this.#operations.set(operation.symbol, operation)

        return this
    }

    resolve(symbol) {
        const operation = this.#operations.get(symbol)

        if (!operation) {
            throw new UnknownOperationError(symbol)
        }

        return operation
    }

    get availableSymbols() {
        return [...this.#operations.keys()]
    }
}

module.exports = { OperationRegistry }
