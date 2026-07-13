/*
EventEmitter

Implementación mínima del patrón Publicador/Suscriptor (Pub/Sub).
Sirve de base para cualquier clase que necesite emitir eventos
y permitir que otras partes del sistema se suscriban a ellos,
sin acoplarse directamente entre sí (arquitectura orientada a eventos).
*/

class EventEmitter {

    #listeners = new Map()

    on(eventName, listener) {
        if (typeof listener !== "function") {
            throw new TypeError("El listener debe ser una función")
        }

        if (!this.#listeners.has(eventName)) {
            this.#listeners.set(eventName, new Set())
        }

        this.#listeners.get(eventName).add(listener)

        // Se devuelve una función de desuscripción para facilitar la limpieza
        return () => this.off(eventName, listener)
    }

    off(eventName, listener) {
        this.#listeners.get(eventName)?.delete(listener)
    }

    emit(eventName, payload) {
        this.#listeners.get(eventName)?.forEach(listener => listener(payload))
    }
}

module.exports = EventEmitter
