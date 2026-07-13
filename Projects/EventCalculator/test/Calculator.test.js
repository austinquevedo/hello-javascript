const { Calculator } = require("../src/Calculator")
const { OperationRegistry } = require("../src/operations/OperationRegistry")
const {
    AdditionOperation,
    SubtractionOperation,
    MultiplicationOperation,
    DivisionOperation,
    ModuloOperation,
    PowerOperation,
} = require("../src/operations/BasicOperations")
const {
    DivisionByZeroError,
    InvalidOperandError,
    UnknownOperationError,
} = require("../src/errors/CalculatorErrors")
const { HistoryLogger } = require("../src/subscribers/HistoryLogger")

describe("Calculator - operaciones básicas", () => {
    let calculator

    beforeEach(() => {
        calculator = new Calculator()
    })

    test("suma dos números", () => {
        expect(calculator.calculate("+", 2, 3)).toBe(5)
    })

    test("resta dos números", () => {
        expect(calculator.calculate("-", 10, 4)).toBe(6)
    })

    test("multiplica dos números", () => {
        expect(calculator.calculate("*", 6, 7)).toBe(42)
    })

    test("divide dos números", () => {
        expect(calculator.calculate("/", 20, 4)).toBe(5)
    })
})

describe("Calculator - manejo de errores", () => {
    let calculator

    beforeEach(() => {
        calculator = new Calculator()
    })

    test("dividir entre 0 lanza DivisionByZeroError", () => {
        expect(() => calculator.calculate("/", 10, 0)).toThrow(DivisionByZeroError)
    })

    test("operando no numérico lanza InvalidOperandError", () => {
        expect(() => calculator.calculate("+", "a", 2)).toThrow(InvalidOperandError)
    })

    test("operando NaN lanza InvalidOperandError", () => {
        expect(() => calculator.calculate("+", NaN, 2)).toThrow(InvalidOperandError)
    })

    test("operando infinito lanza InvalidOperandError", () => {
        expect(() => calculator.calculate("+", Infinity, 2)).toThrow(InvalidOperandError)
    })

    test("símbolo de operación desconocido lanza UnknownOperationError", () => {
        expect(() => calculator.calculate("?", 1, 2)).toThrow(UnknownOperationError)
    })
})

describe("Calculator - extensibilidad (Open/Closed)", () => {
    test("permite registrar nuevas operaciones sin modificar Calculator", () => {
        const calculator = new Calculator()

        calculator.registerOperation(new ModuloOperation())
        calculator.registerOperation(new PowerOperation())

        expect(calculator.calculate("%", 10, 3)).toBe(1)
        expect(calculator.calculate("^", 2, 5)).toBe(32)
    })

    test("el módulo entre 0 lanza DivisionByZeroError", () => {
        const calculator = new Calculator()
        calculator.registerOperation(new ModuloOperation())

        expect(() => calculator.calculate("%", 10, 0)).toThrow(DivisionByZeroError)
    })

    test("permite inyectar un registro de operaciones personalizado (Dependency Inversion)", () => {
        const registry = new OperationRegistry([new AdditionOperation()])
        const calculator = new Calculator({ operationRegistry: registry })

        expect(calculator.calculate("+", 1, 1)).toBe(2)
        expect(() => calculator.calculate("-", 1, 1)).toThrow(UnknownOperationError)
    })
})

describe("Calculator - arquitectura orientada a eventos", () => {
    test("emite calculation:succeeded en un cálculo correcto", () => {
        const calculator = new Calculator()
        const handler = jest.fn()

        calculator.on("calculation:succeeded", handler)
        calculator.calculate("+", 2, 2)

        expect(handler).toHaveBeenCalledWith({ symbol: "+", a: 2, b: 2, result: 4 })
    })

    test("emite calculation:failed cuando la operación lanza un error", () => {
        const calculator = new Calculator()
        const handler = jest.fn()

        calculator.on("calculation:failed", handler)

        expect(() => calculator.calculate("/", 1, 0)).toThrow(DivisionByZeroError)
        expect(handler).toHaveBeenCalledTimes(1)
        expect(handler.mock.calls[0][0].error).toBeInstanceOf(DivisionByZeroError)
    })

    test("un suscriptor deja de recibir eventos tras desuscribirse", () => {
        const calculator = new Calculator()
        const handler = jest.fn()

        const unsubscribe = calculator.on("calculation:succeeded", handler)
        unsubscribe()
        calculator.calculate("+", 1, 1)

        expect(handler).not.toHaveBeenCalled()
    })

    test("HistoryLogger acumula los cálculos como suscriptor independiente", () => {
        const calculator = new Calculator()
        const historyLogger = new HistoryLogger().subscribeTo(calculator)

        calculator.calculate("+", 1, 2)
        expect(() => calculator.calculate("/", 1, 0)).toThrow(DivisionByZeroError)

        expect(historyLogger.entries).toEqual([
            { symbol: "+", a: 1, b: 2, result: 3, ok: true },
            { symbol: "/", a: 1, b: 0, error: "No es posible dividir entre 0.", ok: false },
        ])
    })
})

describe("MultiplicationOperation y SubtractionOperation - unidad", () => {
    test("cumplen el contrato symbol/execute", () => {
        expect(new MultiplicationOperation().symbol).toBe("*")
        expect(new SubtractionOperation().symbol).toBe("-")
    })
})
