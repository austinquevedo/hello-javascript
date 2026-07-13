const Operation = require('./Operation');

class SubtractOperation extends Operation {
  constructor() {
    super('-');
  }

  execute(a, b) {
    return a - b;
  }
}

module.exports = SubtractOperation;
