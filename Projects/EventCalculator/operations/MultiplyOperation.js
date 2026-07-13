const Operation = require('./Operation');

class MultiplyOperation extends Operation {
  constructor() {
    super('*');
  }

  execute(a, b) {
    return a * b;
  }
}

module.exports = MultiplyOperation;
