const InvalidOperandError = require("../errors/InvalidOperandError")

/*
NumberValidator

Única responsabilidad: comprobar que un valor es un número finito
utilizable por una operación. No sabe nada de operaciones, eventos
ni de la calculadora en sí (responsabilidad única).
*/

class NumberValidator {

    assertIsValid(value) {
        if (typeof value !== "number" || Number.isNaN(value) || !Number.isFinite(value)) {
            throw new InvalidOperandError(value)
        }
    }
}

module.exports = NumberValidator
