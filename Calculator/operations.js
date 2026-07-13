/*
Cada operación es una clase independiente que implementa la misma interfaz
(`symbol` + `execute`). Así se cumple:
  - SRP: cada clase solo sabe calcular su propia operación.
  - OCP: se pueden añadir operaciones nuevas sin tocar el resto del código.
  - LSP: cualquier subclase de Operation es intercambiable por otra.
*/

const { DivisionByZeroError } = require("./errors")

class Operation {
    get symbol() {
        throw new Error("La propiedad 'symbol' debe implementarse en la subclase.")
    }

    execute(_a, _b) {
        throw new Error("El método 'execute' debe implementarse en la subclase.")
    }
}

class AddOperation extends Operation {
    get symbol() { return "+" }
    execute(a, b) { return a + b }
}

class SubtractOperation extends Operation {
    get symbol() { return "-" }
    execute(a, b) { return a - b }
}

class MultiplyOperation extends Operation {
    get symbol() { return "*" }
    execute(a, b) { return a * b }
}

class DivideOperation extends Operation {
    get symbol() { return "/" }
    execute(a, b) {
        if (b === 0) throw new DivisionByZeroError()
        return a / b
    }
}

class ModuloOperation extends Operation {
    get symbol() { return "%" }
    execute(a, b) {
        if (b === 0) throw new DivisionByZeroError()
        return a % b
    }
}

class PowerOperation extends Operation {
    get symbol() { return "^" }
    execute(a, b) { return a ** b }
}

module.exports = {
    Operation,
    AddOperation,
    SubtractOperation,
    MultiplyOperation,
    DivideOperation,
    ModuloOperation,
    PowerOperation,
}
