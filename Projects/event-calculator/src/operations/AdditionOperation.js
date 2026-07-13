const { Operation } = require("./Operation")

class AdditionOperation extends Operation {
    get symbol() {
        return "+"
    }

    execute(a, b) {
        return a + b
    }
}

module.exports = { AdditionOperation }
