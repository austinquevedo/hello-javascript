/*
Emisor de eventos minimalista (patrón Observer/Pub-Sub).
Permite suscribirse (on), desuscribirse (off) y emitir (emit) eventos,
desacoplando a quien produce un evento de quien lo consume.
*/

class EventEmitter {
    #listeners = new Map()

    on(eventName, handler) {
        if (!this.#listeners.has(eventName)) {
            this.#listeners.set(eventName, new Set())
        }
        this.#listeners.get(eventName).add(handler)

        return () => this.off(eventName, handler)
    }

    off(eventName, handler) {
        this.#listeners.get(eventName)?.delete(handler)
    }

    emit(eventName, payload) {
        this.#listeners.get(eventName)?.forEach((handler) => handler(payload))
    }
}

module.exports = { EventEmitter }
