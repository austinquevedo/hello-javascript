const { Calculator } = require('./Calculator')
const { OperationRegistry } = require('./OperationRegistry')
const { Operation } = require('./operations/Operation')
const { AddOperation } = require('./operations/AddOperation')
const { SubtractOperation } = require('./operations/SubtractOperation')
const { MultiplyOperation } = require('./operations/MultiplyOperation')
const { DivideOperation } = require('./operations/DivideOperation')
const { DivisionByZeroError } = require('./errors/DivisionByZeroError')
const { InvalidOperandError } = require('./errors/InvalidOperandError')
const { UnknownOperationError } = require('./errors/UnknownOperationError')

function buildCalculator() {
    const registry = new OperationRegistry()
        .register(new AddOperation())
        .register(new SubtractOperation())
        .register(new MultiplyOperation())
        .register(new DivideOperation())

    return new Calculator(registry)
}

describe('Operaciones básicas', () => {
    const calculator = buildCalculator()

    test('suma', () => {
        expect(calculator.calculate('+', 5, 3)).toBe(8)
    })

    test('resta', () => {
        expect(calculator.calculate('-', 10, 4)).toBe(6)
    })

    test('multiplicación', () => {
        expect(calculator.calculate('*', 6, 7)).toBe(42)
    })

    test('división', () => {
        expect(calculator.calculate('/', 20, 4)).toBe(5)
    })
})

describe('Casos de error', () => {
    const calculator = buildCalculator()

    test('división entre cero lanza DivisionByZeroError', () => {
        expect(() => calculator.calculate('/', 8, 0)).toThrow(DivisionByZeroError)
    })

    test('operación desconocida lanza UnknownOperationError', () => {
        expect(() => calculator.calculate('%', 5, 2)).toThrow(UnknownOperationError)
    })

    test('operando no numérico lanza InvalidOperandError', () => {
        expect(() => calculator.calculate('+', 'a', 2)).toThrow(InvalidOperandError)
    })

    test('operando NaN lanza InvalidOperandError', () => {
        expect(() => calculator.calculate('+', NaN, 2)).toThrow(InvalidOperandError)
    })

    test('operando infinito lanza InvalidOperandError', () => {
        expect(() => calculator.calculate('+', Infinity, 2)).toThrow(InvalidOperandError)
    })
})

describe('Arquitectura orientada a eventos', () => {
    test('emite calculation:requested y calculation:succeeded en un cálculo válido', () => {
        const calculator = buildCalculator()
        const requested = jest.fn()
        const succeeded = jest.fn()
        const failed = jest.fn()

        calculator.on(Calculator.EVENTS.CALCULATION_REQUESTED, requested)
        calculator.on(Calculator.EVENTS.CALCULATION_SUCCEEDED, succeeded)
        calculator.on(Calculator.EVENTS.CALCULATION_FAILED, failed)

        calculator.calculate('+', 2, 3)

        expect(requested).toHaveBeenCalledWith({ symbol: '+', a: 2, b: 3 })
        expect(succeeded).toHaveBeenCalledWith({ symbol: '+', a: 2, b: 3, result: 5 })
        expect(failed).not.toHaveBeenCalled()
    })

    test('emite calculation:failed cuando ocurre un error', () => {
        const calculator = buildCalculator()
        const failed = jest.fn()

        calculator.on(Calculator.EVENTS.CALCULATION_FAILED, failed)

        expect(() => calculator.calculate('/', 1, 0)).toThrow(DivisionByZeroError)
        expect(failed).toHaveBeenCalledTimes(1)
        expect(failed.mock.calls[0][0].error).toBeInstanceOf(DivisionByZeroError)
    })

    test('admite múltiples suscriptores independientes', () => {
        const calculator = buildCalculator()
        const subscriberOne = jest.fn()
        const subscriberTwo = jest.fn()

        calculator.on(Calculator.EVENTS.CALCULATION_SUCCEEDED, subscriberOne)
        calculator.on(Calculator.EVENTS.CALCULATION_SUCCEEDED, subscriberTwo)

        calculator.calculate('*', 3, 3)

        expect(subscriberOne).toHaveBeenCalledTimes(1)
        expect(subscriberTwo).toHaveBeenCalledTimes(1)
    })
})

describe('Principio abierto/cerrado (OCP)', () => {
    test('se puede añadir una operación nueva sin modificar Calculator ni OperationRegistry', () => {
        class PowerOperation extends Operation {
            get symbol() {
                return '^'
            }

            execute(a, b) {
                return a ** b
            }
        }

        const registry = new OperationRegistry().register(new PowerOperation())
        const calculator = new Calculator(registry)

        expect(calculator.calculate('^', 2, 10)).toBe(1024)
    })
})
