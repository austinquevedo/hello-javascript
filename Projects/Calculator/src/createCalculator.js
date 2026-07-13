const Calculator = require("./core/Calculator")
const OperationRegistry = require("./core/operations/OperationRegistry")
const AddOperation = require("./core/operations/AddOperation")
const SubtractOperation = require("./core/operations/SubtractOperation")
const MultiplyOperation = require("./core/operations/MultiplyOperation")
const DivideOperation = require("./core/operations/DivideOperation")

/*
createCalculator

Punto único de composición: registra las operaciones básicas soportadas.
Añadir una operación nueva (potencia, módulo, raíz...) solo requiere
crear una clase Operation y registrarla aquí, sin modificar Calculator,
OperationRegistry ni las operaciones existentes (abierto/cerrado).
*/

function createCalculator() {
    const registry = new OperationRegistry()
        .register(new AddOperation())
        .register(new SubtractOperation())
        .register(new MultiplyOperation())
        .register(new DivideOperation())

    return new Calculator({ operationRegistry: registry })
}

module.exports = createCalculator
