const Operation = require('./Operation');

class AddOperation extends Operation {
  constructor() {
    super('+');
  }

  execute(a, b) {
    return a + b;
  }
}

module.exports = AddOperation;
