class Operation {
    get symbol() {
        throw new Error('Operation.symbol debe ser implementado por la subclase')
    }

    execute(_a, _b) {
        throw new Error('Operation.execute debe ser implementado por la subclase')
    }
}

module.exports = { Operation }
