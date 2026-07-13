/*
EventEmitter
Implementación mínima del patrón Observer/Publicador-Suscriptor.
Permite a la calculadora emitir eventos y a otros módulos suscribirse a ellos
sin conocerse entre sí (bajo acoplamiento, base de la arquitectura orientada
a eventos que pide el enunciado).
*/

class EventEmitter {
    #listeners = new Map()

    // Se suscribe a un evento y devuelve una función para cancelar la suscripción
    on(eventName, listener) {
        if (typeof listener !== "function") {
            throw new TypeError("El listener debe ser una función")
        }

        if (!this.#listeners.has(eventName)) {
            this.#listeners.set(eventName, new Set())
        }
        this.#listeners.get(eventName).add(listener)

        return () => this.off(eventName, listener)
    }

    // Cancela una suscripción concreta
    off(eventName, listener) {
        this.#listeners.get(eventName)?.delete(listener)
    }

    // Notifica a todos los suscriptores de un evento
    emit(eventName, payload) {
        this.#listeners.get(eventName)?.forEach((listener) => listener(payload))
    }
}

module.exports = { EventEmitter }
