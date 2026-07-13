const { Operation } = require('./Operation')

class SubtractOperation extends Operation {
    get symbol() {
        return '-'
    }

    execute(a, b) {
        return a - b
    }
}

module.exports = { SubtractOperation }
