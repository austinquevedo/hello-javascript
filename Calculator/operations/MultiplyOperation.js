const { Operation } = require('./Operation')

class MultiplyOperation extends Operation {
    get symbol() {
        return '*'
    }

    execute(a, b) {
        return a * b
    }
}

module.exports = { MultiplyOperation }
