const { EVENTS } = require("../Calculator")

/*
HistoryTracker
Suscriptor que mantiene un historial de cálculos correctos. Se puede añadir
o quitar en cualquier momento sin modificar Calculator (Abierto/Cerrado).
*/
class HistoryTracker {
    #entries = []
    #unsubscribe

    constructor(calculator) {
        this.#unsubscribe = calculator.on(EVENTS.CALCULATE_SUCCESS, ({ a, symbol, b, result }) => {
            this.#entries.push({ a, symbol, b, result, timestamp: new Date() })
        })
    }

    get entries() {
        return [...this.#entries]
    }

    clear() {
        this.#entries = []
    }

    unsubscribe() {
        this.#unsubscribe()
    }
}

module.exports = { HistoryTracker }
