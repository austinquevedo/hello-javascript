/*
Suscriptor de ejemplo: guarda un historial de cálculos exitosos y fallidos
escuchando los eventos de la calculadora, sin que Calculator sepa que existe.
*/

class HistoryLogger {
    #entries = []
    #unsubscribers = []

    subscribeTo(calculator) {
        this.#unsubscribers.push(
            calculator.on("calculation:succeeded", ({ symbol, a, b, result }) => {
                this.#entries.push({ symbol, a, b, result, ok: true })
            }),
            calculator.on("calculation:failed", ({ symbol, a, b, error }) => {
                this.#entries.push({ symbol, a, b, error: error.message, ok: false })
            })
        )

        return this
    }

    unsubscribe() {
        this.#unsubscribers.forEach((unsubscribe) => unsubscribe())
        this.#unsubscribers = []
    }

    get entries() {
        return [...this.#entries]
    }
}

module.exports = { HistoryLogger }
