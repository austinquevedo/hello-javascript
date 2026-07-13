const Calculator = require('./Calculator');
const ConsoleLogger = require('./subscribers/ConsoleLogger');
const HistoryTracker = require('./subscribers/HistoryTracker');

const calculator = new Calculator();

// eslint-disable-next-line no-new
new ConsoleLogger(calculator);
const history = new HistoryTracker(calculator);

calculator.calculate('add', 2, 3);
calculator.calculate('subtract', 10, 4);
calculator.calculate('multiply', 6, 7);
calculator.calculate('divide', 20, 5);

try {
  calculator.calculate('divide', 10, 0);
} catch {
  // El error ya fue notificado a los suscriptores mediante "operation:error"
}

try {
  calculator.calculate('sqrt', 9, 2);
} catch {
  // Operación no registrada
}

try {
  calculator.calculate('add', '2', 3);
} catch {
  // Operando inválido
}

console.log('\nHistorial de operaciones exitosas:');
console.log(history.getHistory());
