const CalculatorError = require('./CalculatorError');

class UnknownOperationError extends CalculatorError {
  constructor(name) {
    super(`La operación "${name}" no está registrada`);
    this.operation = name;
  }
}

module.exports = UnknownOperationError;
