const Operation = require("./Operation")
const UnsupportedOperationError = require("../errors/UnsupportedOperationError")

/*
OperationRegistry

Responsable únicamente de almacenar y resolver operaciones por su símbolo
(principio de responsabilidad única). La Calculator depende de esta
abstracción para resolver operaciones en lugar de conocer sus
implementaciones concretas (principio de inversión de dependencias).
*/

class OperationRegistry {

    #operations = new Map()

    register(operation) {
        if (!(operation instanceof Operation)) {
            throw new TypeError("Solo se pueden registrar instancias de Operation")
        }

        this.#operations.set(operation.symbol, operation)
        return this
    }

    resolve(symbol) {
        const operation = this.#operations.get(symbol)

        if (!operation) {
            throw new UnsupportedOperationError(symbol)
        }

        return operation
    }

    get availableSymbols() {
        return [...this.#operations.keys()]
    }
}

module.exports = OperationRegistry
