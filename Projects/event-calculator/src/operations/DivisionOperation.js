const { Operation } = require("./Operation")
const { DivisionByZeroError } = require("../errors/DivisionByZeroError")

class DivisionOperation extends Operation {
    get symbol() {
        return "/"
    }

    execute(a, b) {
        if (b === 0) {
            throw new DivisionByZeroError()
        }
        return a / b
    }
}

module.exports = { DivisionOperation }
