const { Operation } = require("./Operation")

class MultiplicationOperation extends Operation {
    get symbol() {
        return "*"
    }

    execute(a, b) {
        return a * b
    }
}

module.exports = { MultiplicationOperation }
