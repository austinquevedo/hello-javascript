const createCalculator = require("./createCalculator")
const { DivisionByZeroError, InvalidOperandError, UnsupportedOperationError } = require("./core/errors")

/*
Demo de uso: se muestra la suscripción a eventos y el manejo de los
distintos casos de error de forma independiente al cálculo en sí.
*/

const calculator = createCalculator()

calculator.on("calculate", ({ symbol, a, b }) => {
    console.log(`> Calculando: ${a} ${symbol} ${b}`)
})

calculator.on("result", ({ symbol, a, b, result }) => {
    console.log(`  Resultado: ${a} ${symbol} ${b} = ${result}`)
})

calculator.on("error", (error) => {
    console.error(`  Error [${error.code}]: ${error.message}`)
})

// Suscripción específica a un tipo de error concreto
calculator.on("error:DIVISION_BY_ZERO", () => {
    console.error("  ⚠ Aviso especializado: intento de división entre cero detectado")
})

calculator.calculate("+", 4, 6)
calculator.calculate("-", 10, 3)
calculator.calculate("*", 7, 8)
calculator.calculate("/", 20, 4)

try {
    calculator.calculate("/", 5, 0)
} catch (error) {
    if (error instanceof DivisionByZeroError) {
        // Ya gestionado también vía eventos; aquí se ilustra el manejo síncrono
    }
}

try {
    calculator.calculate("+", "5a", 2)
} catch (error) {
    if (error instanceof InvalidOperandError) {
        // Operando inválido controlado
    }
}

try {
    calculator.calculate("^", 2, 3)
} catch (error) {
    if (error instanceof UnsupportedOperationError) {
        // Operación no soportada controlada
    }
}
