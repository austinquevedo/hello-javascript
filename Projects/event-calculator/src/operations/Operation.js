/*
Operation
Interfaz (contrato) que deben cumplir todas las operaciones.
La calculadora solo conoce esta abstracción (Inversión de dependencias),
nunca las clases concretas de cada operación.
*/

class Operation {
    // Símbolo que identifica la operación, ej: "+", "-", "*", "/"
    get symbol() {
        throw new Error("La operación debe definir un símbolo")
    }

    // Ejecuta la operación sobre dos operandos ya validados
    execute(_a, _b) {
        throw new Error("La operación debe implementar execute(a, b)")
    }
}

module.exports = { Operation }
