const { Operation } = require("./Operation")

class SubtractionOperation extends Operation {
    get symbol() {
        return "-"
    }

    execute(a, b) {
        return a - b
    }
}

module.exports = { SubtractionOperation }
