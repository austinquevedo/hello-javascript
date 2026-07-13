/*
Contrato (interfaz) que debe cumplir toda operación.
Sirve de base para el principio Open/Closed: se pueden añadir nuevas
operaciones creando una clase que la extienda, sin modificar la calculadora.
*/

class Operation {
    get symbol() {
        throw new Error("La operación debe implementar el getter 'symbol'.")
    }

    execute(_a, _b) {
        throw new Error("La operación debe implementar el método 'execute'.")
    }
}

module.exports = { Operation }
