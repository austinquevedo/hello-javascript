const CalculatorError = require('./CalculatorError');

class DivisionByZeroError extends CalculatorError {
  constructor(dividend) {
    super(`No se puede dividir ${dividend} entre 0`);
    this.dividend = dividend;
  }
}

module.exports = DivisionByZeroError;
