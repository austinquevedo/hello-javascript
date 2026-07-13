const Operation = require('./Operation');
const DivisionByZeroError = require('../errors/DivisionByZeroError');

class DivideOperation extends Operation {
  constructor() {
    super('/');
  }

  execute(a, b) {
    if (b === 0) {
      throw new DivisionByZeroError(a);
    }
    return a / b;
  }
}

module.exports = DivideOperation;
