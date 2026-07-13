const AddOperation = require('./AddOperation');
const SubtractOperation = require('./SubtractOperation');
const MultiplyOperation = require('./MultiplyOperation');
const DivideOperation = require('./DivideOperation');
const UnknownOperationError = require('../errors/UnknownOperationError');

/**
 * Registro de operaciones disponibles para la calculadora.
 *
 * Aplica el principio Open/Closed: para añadir una operación nueva
 * (potencia, módulo, raíz...) basta con crear una clase que extienda
 * `Operation` y registrarla, sin tener que modificar `Calculator`.
 */
class OperationRegistry {
  constructor() {
    this.operations = new Map();

    this.register('add', new AddOperation());
    this.register('subtract', new SubtractOperation());
    this.register('multiply', new MultiplyOperation());
    this.register('divide', new DivideOperation());
  }

  register(name, operation) {
    this.operations.set(name, operation);
  }

  get(name) {
    const operation = this.operations.get(name);
    if (!operation) {
      throw new UnknownOperationError(name);
    }
    return operation;
  }

  list() {
    return [...this.operations.keys()];
  }
}

module.exports = OperationRegistry;
