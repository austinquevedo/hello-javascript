const { Calculator } = require('../Calculator')

class ConsoleLogger {
    constructor(calculator) {
        calculator.on(Calculator.EVENTS.CALCULATION_REQUESTED, this.#onRequested)
        calculator.on(Calculator.EVENTS.CALCULATION_SUCCEEDED, this.#onSucceeded)
        calculator.on(Calculator.EVENTS.CALCULATION_FAILED, this.#onFailed)
    }

    #onRequested = ({ symbol, a, b }) => {
        console.log(`→ Calculando ${a} ${symbol} ${b}`)
    }

    #onSucceeded = ({ symbol, a, b, result }) => {
        console.log(`✓ ${a} ${symbol} ${b} = ${result}`)
    }

    #onFailed = ({ symbol, a, b, error }) => {
        console.error(`✗ Error en ${a} ${symbol} ${b}: ${error.message}`)
    }
}

module.exports = { ConsoleLogger }
