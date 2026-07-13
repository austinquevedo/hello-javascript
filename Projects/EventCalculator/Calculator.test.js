const Calculator = require('./Calculator');
const DivisionByZeroError = require('./errors/DivisionByZeroError');
const InvalidOperandError = require('./errors/InvalidOperandError');
const UnknownOperationError = require('./errors/UnknownOperationError');

describe('Calculator', () => {
  let calculator;

  beforeEach(() => {
    calculator = new Calculator();
  });

  test('suma dos números correctamente', () => {
    expect(calculator.calculate('add', 2, 3)).toBe(5);
  });

  test('resta dos números correctamente', () => {
    expect(calculator.calculate('subtract', 10, 4)).toBe(6);
  });

  test('multiplica dos números correctamente', () => {
    expect(calculator.calculate('multiply', 6, 7)).toBe(42);
  });

  test('divide dos números correctamente', () => {
    expect(calculator.calculate('divide', 20, 5)).toBe(4);
  });

  test('lanza DivisionByZeroError al dividir entre 0', () => {
    expect(() => calculator.calculate('divide', 10, 0)).toThrow(DivisionByZeroError);
  });

  test('lanza InvalidOperandError con operandos no numéricos', () => {
    expect(() => calculator.calculate('add', '2', 3)).toThrow(InvalidOperandError);
    expect(() => calculator.calculate('add', NaN, 3)).toThrow(InvalidOperandError);
  });

  test('lanza UnknownOperationError con una operación no registrada', () => {
    expect(() => calculator.calculate('sqrt', 9, 2)).toThrow(UnknownOperationError);
  });

  test('emite "operation:success" con los datos correctos', () => {
    const listener = jest.fn();
    calculator.on('operation:success', listener);

    calculator.calculate('add', 1, 1);

    expect(listener).toHaveBeenCalledWith(
      expect.objectContaining({ operation: 'add', operands: [1, 1], result: 2 }),
    );
  });

  test('emite "operation:error" cuando la operación falla', () => {
    const listener = jest.fn();
    calculator.on('operation:error', listener);

    expect(() => calculator.calculate('divide', 1, 0)).toThrow();
    expect(listener).toHaveBeenCalledTimes(1);
  });

  test('permite registrar nuevas operaciones sin modificar Calculator (Open/Closed)', () => {
    class PowerOperation {
      // eslint-disable-next-line class-methods-use-this
      execute(a, b) {
        return a ** b;
      }
    }

    calculator.registry.register('power', new PowerOperation());

    expect(calculator.calculate('power', 2, 3)).toBe(8);
  });
});
