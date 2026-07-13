/**
 * Error base de la calculadora. El resto de errores específicos
 * heredan de esta clase para poder distinguirse con `instanceof CalculatorError`.
 */
class CalculatorError extends Error {
  constructor(message) {
    super(message);
    this.name = this.constructor.name;
  }
}

module.exports = CalculatorError;
