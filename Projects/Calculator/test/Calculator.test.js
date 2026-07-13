const createCalculator = require("../src/createCalculator")
const Calculator = require("../src/core/Calculator")
const OperationRegistry = require("../src/core/operations/OperationRegistry")
const Operation = require("../src/core/operations/Operation")
const AddOperation = require("../src/core/operations/AddOperation")
const {
    DivisionByZeroError,
    InvalidOperandError,
    UnsupportedOperationError,
} = require("../src/core/errors")

describe("Calculator - operaciones básicas", () => {
    let calculator

    beforeEach(() => {
        calculator = createCalculator()
    })

    test("suma dos números", () => {
        expect(calculator.calculate("+", 2, 3)).toBe(5)
    })

    test("resta dos números", () => {
        expect(calculator.calculate("-", 10, 4)).toBe(6)
    })

    test("multiplica dos números", () => {
        expect(calculator.calculate("*", 3, 4)).toBe(12)
    })

    test("divide dos números", () => {
        expect(calculator.calculate("/", 10, 2)).toBe(5)
    })
})

describe("Calculator - casos de error", () => {
    let calculator

    beforeEach(() => {
        calculator = createCalculator()
    })

    test("lanza DivisionByZeroError al dividir entre 0", () => {
        expect(() => calculator.calculate("/", 5, 0)).toThrow(DivisionByZeroError)
    })

    test("lanza InvalidOperandError si un operando no es un número", () => {
        expect(() => calculator.calculate("+", "abc", 2)).toThrow(InvalidOperandError)
    })

    test("lanza InvalidOperandError si un operando es NaN", () => {
        expect(() => calculator.calculate("+", NaN, 2)).toThrow(InvalidOperandError)
    })

    test("lanza InvalidOperandError si un operando es Infinity", () => {
        expect(() => calculator.calculate("+", Infinity, 2)).toThrow(InvalidOperandError)
    })

    test("lanza UnsupportedOperationError con un símbolo no soportado", () => {
        expect(() => calculator.calculate("^", 2, 3)).toThrow(UnsupportedOperationError)
    })
})

describe("Calculator - eventos y suscripciones", () => {
    let calculator

    beforeEach(() => {
        calculator = createCalculator()
    })

    test("emite 'calculate' y 'result' en un cálculo correcto", () => {
        const onCalculate = jest.fn()
        const onResult = jest.fn()

        calculator.on("calculate", onCalculate)
        calculator.on("result", onResult)

        calculator.calculate("+", 2, 2)

        expect(onCalculate).toHaveBeenCalledWith({ symbol: "+", a: 2, b: 2 })
        expect(onResult).toHaveBeenCalledWith({ symbol: "+", a: 2, b: 2, result: 4 })
    })

    test("emite 'error' y el evento específico del código de error", () => {
        const onError = jest.fn()
        const onDivisionByZero = jest.fn()

        calculator.on("error", onError)
        calculator.on("error:DIVISION_BY_ZERO", onDivisionByZero)

        expect(() => calculator.calculate("/", 8, 0)).toThrow(DivisionByZeroError)

        expect(onError).toHaveBeenCalledTimes(1)
        expect(onDivisionByZero).toHaveBeenCalledTimes(1)
    })

    test("permite desuscribirse mediante el valor devuelto por on()", () => {
        const listener = jest.fn()
        const unsubscribe = calculator.on("result", listener)

        unsubscribe()
        calculator.calculate("+", 1, 1)

        expect(listener).not.toHaveBeenCalled()
    })
})

describe("Calculator - extensibilidad (abierto/cerrado)", () => {
    test("permite registrar una operación nueva sin modificar Calculator", () => {
        class PowerOperation extends Operation {
            get symbol() {
                return "^"
            }
            execute(a, b) {
                return a ** b
            }
        }

        const registry = new OperationRegistry()
            .register(new AddOperation())
            .register(new PowerOperation())

        const calculator = new Calculator({ operationRegistry: registry })

        expect(calculator.calculate("^", 2, 3)).toBe(8)
    })
})
