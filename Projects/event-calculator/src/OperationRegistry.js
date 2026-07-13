const { Operation } = require("./operations/Operation")
const { UnsupportedOperationError } = require("./errors/UnsupportedOperationError")

/*
OperationRegistry
Catálogo de operaciones disponibles. Añadir una operación nueva (potencia,
módulo, etc.) solo requiere registrarla aquí, sin tocar la clase Calculator
(principio Abierto/Cerrado).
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

module.exports = { OperationRegistry }
