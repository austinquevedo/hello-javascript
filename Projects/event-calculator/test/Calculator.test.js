const { Calculator, EVENTS } = require("../src/Calculator")
const { OperationRegistry } = require("../src/OperationRegistry")
const { AdditionOperation } = require("../src/operations/AdditionOperation")
const { SubtractionOperation } = require("../src/operations/SubtractionOperation")
const { MultiplicationOperation } = require("../src/operations/MultiplicationOperation")
const { DivisionOperation } = require("../src/operations/DivisionOperation")
const { DivisionByZeroError } = require("../src/errors/DivisionByZeroError")
const { InvalidOperandError } = require("../src/errors/InvalidOperandError")
const { UnsupportedOperationError } = require("../src/errors/UnsupportedOperationError")
const { HistoryTracker } = require("../src/subscribers/HistoryTracker")

function createCalculator() {
    const registry = new OperationRegistry()
        .register(new AdditionOperation())
        .register(new SubtractionOperation())
        .register(new MultiplicationOperation())
        .register(new DivisionOperation())

    return new Calculator(registry)
}

describe("Operaciones básicas", () => {
    const calculator = createCalculator()

    test("Suma", () => {
        expect(calculator.calculate(2, "+", 3)).toBe(5)
    })

    test("Resta", () => {
        expect(calculator.calculate(2, "-", 3)).toBe(-1)
    })

    test("Multiplicación", () => {
        expect(calculator.calculate(2, "*", 3)).toBe(6)
    })

    test("División", () => {
        expect(calculator.calculate(6, "/", 3)).toBe(2)
    })
})

describe("Casos de error", () => {
    const calculator = createCalculator()

    test("División entre 0 lanza DivisionByZeroError", () => {
        expect(() => calculator.calculate(1, "/", 0)).toThrow(DivisionByZeroError)
    })

    test("Operador no soportado lanza UnsupportedOperationError", () => {
        expect(() => calculator.calculate(1, "%", 2)).toThrow(UnsupportedOperationError)
    })

    test.each([
        ["5", 2],
        [null, 2],
        [undefined, 2],
        [NaN, 2],
        [Infinity, 2],
        [{}, 2],
        [[], 2],
    ])("Operando inválido (%p) lanza InvalidOperandError", (a, b) => {
        expect(() => calculator.calculate(a, "+", b)).toThrow(InvalidOperandError)
    })
})

describe("Arquitectura orientada a eventos", () => {
    test("Emite calculate:start y calculate:success en una operación correcta", () => {
        const calculator = createCalculator()
        const startListener = jest.fn()
        const successListener = jest.fn()
        const errorListener = jest.fn()

        calculator.on(EVENTS.CALCULATE_START, startListener)
        calculator.on(EVENTS.CALCULATE_SUCCESS, successListener)
        calculator.on(EVENTS.CALCULATE_ERROR, errorListener)

        calculator.calculate(4, "+", 6)

        expect(startListener).toHaveBeenCalledWith({ a: 4, symbol: "+", b: 6 })
        expect(successListener).toHaveBeenCalledWith({ a: 4, symbol: "+", b: 6, result: 10 })
        expect(errorListener).not.toHaveBeenCalled()
    })

    test("Emite calculate:error en lugar de calculate:success cuando falla", () => {
        const calculator = createCalculator()
        const successListener = jest.fn()
        const errorListener = jest.fn()

        calculator.on(EVENTS.CALCULATE_SUCCESS, successListener)
        calculator.on(EVENTS.CALCULATE_ERROR, errorListener)

        expect(() => calculator.calculate(1, "/", 0)).toThrow(DivisionByZeroError)

        expect(successListener).not.toHaveBeenCalled()
        expect(errorListener).toHaveBeenCalledTimes(1)
        expect(errorListener.mock.calls[0][0].error).toBeInstanceOf(DivisionByZeroError)
    })

    test("Un suscriptor puede darse de baja y deja de recibir eventos", () => {
        const calculator = createCalculator()
        const listener = jest.fn()
        const unsubscribe = calculator.on(EVENTS.CALCULATE_SUCCESS, listener)

        calculator.calculate(1, "+", 1)
        unsubscribe()
        calculator.calculate(2, "+", 2)

        expect(listener).toHaveBeenCalledTimes(1)
    })

    test("HistoryTracker registra únicamente las operaciones correctas", () => {
        const calculator = createCalculator()
        const history = new HistoryTracker(calculator)

        calculator.calculate(1, "+", 1)
        try {
            calculator.calculate(1, "/", 0)
        } catch {
            // ignorado a propósito
        }

        expect(history.entries).toHaveLength(1)
        expect(history.entries[0]).toMatchObject({ a: 1, symbol: "+", b: 1, result: 2 })
    })
})

describe("Principio Abierto/Cerrado", () => {
    test("Se pueden registrar operaciones nuevas sin modificar Calculator", () => {
        const { Operation } = require("../src/operations/Operation")

        class ModuloOperation extends Operation {
            get symbol() {
                return "%"
            }

            execute(a, b) {
                return a % b
            }
        }

        const registry = new OperationRegistry().register(new ModuloOperation())
        const calculator = new Calculator(registry)

        expect(calculator.calculate(7, "%", 2)).toBe(1)
    })
})
