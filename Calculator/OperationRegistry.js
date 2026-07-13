/*
Registro de operaciones disponibles. Separarlo de Calculator cumple ISP
(Calculator no necesita saber cómo se almacenan las operaciones) y permite
que Calculator dependa de esta abstracción en lugar de clases concretas (DIP).
*/

const { Operation } = require("./operations")

class OperationRegistry {
    #operations = new Map()

    register(operation) {
        if (!(operation instanceof Operation)) {
            throw new TypeError("Solo se pueden registrar instancias de Operation.")
        }
        this.#operations.set(operation.symbol, operation)
        return this
    }

    resolve(symbol) {
        return this.#operations.get(symbol)
    }

    has(symbol) {
        return this.#operations.has(symbol)
    }

    get availableOperations() {
        return [...this.#operations.keys()]
    }
}

module.exports = OperationRegistry
