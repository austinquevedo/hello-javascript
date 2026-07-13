const { EVENTS } = require("../Calculator")

/*
ConsoleLogger
Suscriptor que solo sabe imprimir por consola. No conoce a la calculadora
ni al resto de suscriptores, se limita a escuchar eventos (bajo acoplamiento).
*/
class ConsoleLogger {
    #unsubscribers = []

    constructor(calculator) {
        this.#unsubscribers.push(
            calculator.on(EVENTS.CALCULATE_START, ({ a, symbol, b }) => {
                console.log(`▶ Calculando: ${a} ${symbol} ${b}`)
            }),
            calculator.on(EVENTS.CALCULATE_SUCCESS, ({ a, symbol, b, result }) => {
                console.log(`✔ Resultado: ${a} ${symbol} ${b} = ${result}`)
            }),
            calculator.on(EVENTS.CALCULATE_ERROR, ({ error }) => {
                console.log(`✘ Error: ${error.message}`)
            })
        )
    }

    // Cancela todas las suscripciones de este logger
    unsubscribe() {
        this.#unsubscribers.forEach((unsubscribe) => unsubscribe())
        this.#unsubscribers = []
    }
}

module.exports = { ConsoleLogger }
