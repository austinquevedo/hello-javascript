/*
Operaciones básicas de la calculadora.
Cada clase tiene una única responsabilidad: resolver su propia operación.
Todas son intercambiables entre sí (Liskov) porque respetan el contrato de Operation.
*/

const { Operation } = require("./Operation")
const { DivisionByZeroError } = require("../errors/CalculatorErrors")

class AdditionOperation extends Operation {
    get symbol() {
        return "+"
    }

    execute(a, b) {
        return a + b
    }
}

class SubtractionOperation extends Operation {
    get symbol() {
        return "-"
    }

    execute(a, b) {
        return a - b
    }
}

class MultiplicationOperation extends Operation {
    get symbol() {
        return "*"
    }

    execute(a, b) {
        return a * b
    }
}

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

class ModuloOperation extends Operation {
    get symbol() {
        return "%"
    }

    execute(a, b) {
        if (b === 0) {
            throw new DivisionByZeroError()
        }

        return a % b
    }
}

class PowerOperation extends Operation {
    get symbol() {
        return "^"
    }

    execute(a, b) {
        return a ** b
    }
}

module.exports = {
    AdditionOperation,
    SubtractionOperation,
    MultiplicationOperation,
    DivisionOperation,
    ModuloOperation,
    PowerOperation,
}
