const { UnknownOperationError } = require('./errors/UnknownOperationError')

class OperationRegistry {
    #operations = new Map()

    register(operation) {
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

    get availableOperations() {
        return [...this.#operations.keys()]
    }
}

module.exports = { OperationRegistry }
