/*
Suscriptores desacoplados de Calculator: solo conocen los eventos que emite,
nunca su implementación interna. Añadir un suscriptor nuevo no requiere
modificar Calculator (OCP).
*/

const { CalculatorEvents } = require("./Calculator")

class ConsoleLoggerSubscriber {
    constructor(calculator) {
        calculator.on(CalculatorEvents.SUCCESS, this.#onSuccess)
        calculator.on(CalculatorEvents.ERROR, this.#onError)
    }

    #onSuccess = ({ a, symbol, b, result }) => {
        console.log(`✅ ${a} ${symbol} ${b} = ${result}`)
    }

    #onError = ({ a, symbol, b, error }) => {
        console.error(`❌ ${a} ${symbol} ${b} -> ${error.name}: ${error.message}`)
    }
}

class HistorySubscriber {
    #history = []

    constructor(calculator) {
        calculator.on(CalculatorEvents.SUCCESS, this.#onSuccess)
    }

    #onSuccess = (entry) => {
        this.#history.push(entry)
    }

    get history() {
        return [...this.#history]
    }
}

module.exports = { ConsoleLoggerSubscriber, HistorySubscriber }
