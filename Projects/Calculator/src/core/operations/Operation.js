/*
Operation

Interfaz (clase abstracta) que define el contrato que debe cumplir
cualquier operación matemática de la calculadora.

- Principio de sustitución de Liskov: cualquier subclase debe poder
  usarse allí donde se espera una Operation, sin romper el comportamiento.
- Principio abierto/cerrado: para añadir una operación nueva basta con
  crear una nueva subclase, sin modificar el código ya existente.
*/

class Operation {

    get symbol() {
        throw new Error("symbol debe ser implementado por la subclase")
    }

    execute(_a, _b) {
        throw new Error("execute() debe ser implementado por la subclase")
    }
}

module.exports = Operation
