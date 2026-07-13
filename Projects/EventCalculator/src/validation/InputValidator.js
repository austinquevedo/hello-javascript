/*
Responsable únicamente de validar los operandos de entrada.
Separar la validación del cálculo evita que Calculator tenga más de una
razón para cambiar (Single Responsibility).
*/

const { InvalidOperandError } = require("../errors/CalculatorErrors")

class InputValidator {
    assertValidOperand(value) {
        if (typeof value !== "number" || Number.isNaN(value) || !Number.isFinite(value)) {
            throw new InvalidOperandError(value)
        }
    }

    assertValidOperands(a, b) {
        this.assertValidOperand(a)
        this.assertValidOperand(b)
    }
}

module.exports = { InputValidator }
