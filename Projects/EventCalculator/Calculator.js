const EventEmitter = require('events');
const OperationRegistry = require('./operations/OperationRegistry');
const InvalidOperandError = require('./errors/InvalidOperandError');

/**
 * Calculator es el orquestador (Single Responsibility): valida los operandos,
 * delega el cálculo real en la operación correspondiente y notifica el
 * resultado (o el error) a través de eventos.
 *
 * Al extender EventEmitter cualquier número de suscriptores puede reaccionar
 * a `operation:start`, `operation:success` y `operation:error` sin que
 * Calculator necesite conocerlos (Dependency Inversion: depende de la
 * abstracción `OperationRegistry`, no de las operaciones concretas).
 */
class Calculator extends EventEmitter {
  constructor(registry = new OperationRegistry()) {
    super();
    this.registry = registry;
  }

  #validateOperand(value) {
    if (typeof value !== 'number' || Number.isNaN(value)) {
      throw new InvalidOperandError(value);
    }
  }

  calculate(operationName, a, b) {
    this.emit('operation:start', { operation: operationName, operands: [a, b] });

    try {
      this.#validateOperand(a);
      this.#validateOperand(b);

      const operation = this.registry.get(operationName);
      const result = operation.execute(a, b);

      this.emit('operation:success', { operation: operationName, operands: [a, b], result });
      return result;
    } catch (error) {
      this.emit('operation:error', { operation: operationName, operands: [a, b], error });
      throw error;
    }
  }
}

module.exports = Calculator;
