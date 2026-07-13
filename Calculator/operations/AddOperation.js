const { Operation } = require('./Operation')

class AddOperation extends Operation {
    get symbol() {
        return '+'
    }

    execute(a, b) {
        return a + b
    }
}

module.exports = { AddOperation }
