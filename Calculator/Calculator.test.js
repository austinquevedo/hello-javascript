const { Calculator, CalculatorEvents } = require("./Calculator")
const {
    Operation,
    AddOperation,
    SubtractOperation,
    MultiplyOperation,
    DivideOperation,
    ModuloOperation,
    PowerOperation,
} = require("./operations")
const {
    DivisionByZeroError,
    InvalidOperandError,
    UnsupportedOperationError,
} = require("./errors")

function createCalculator() {
    return new Calculator()
        .registerOperation(new AddOperation())
        .registerOperation(new SubtractOperation())
        .registerOperation(new MultiplyOperation())
        .registerOperation(new DivideOperation())
        .registerOperation(new ModuloOperation())
        .registerOperation(new PowerOperation())
}

describe("Operaciones básicas", () => {
    const calculator = createCalculator()

    test("Suma", () => expect(calculator.calculate(2, "+", 3)).toBe(5))
    test("Resta", () => expect(calculator.calculate(5, "-", 3)).toBe(2))
    test("Multiplicación", () => expect(calculator.calculate(4, "*", 3)).toBe(12))
    test("División", () => expect(calculator.calculate(10, "/", 2)).toBe(5))
    test("Módulo", () => expect(calculator.calculate(10, "%", 3)).toBe(1))
    test("Potencia", () => expect(calculator.calculate(2, "^", 3)).toBe(8))
})

describe("Gestión de errores", () => {
    const calculator = createCalculator()

    test("División entre cero lanza DivisionByZeroError", () => {
        expect(() => calculator.calculate(10, "/", 0)).toThrow(DivisionByZeroError)
    })

    test("Módulo entre cero lanza DivisionByZeroError", () => {
        expect(() => calculator.calculate(10, "%", 0)).toThrow(DivisionByZeroError)
    })

    test("Operando no numérico lanza InvalidOperandError", () => {
        expect(() => calculator.calculate("a", "+", 5)).toThrow(InvalidOperandError)
    })

    test("NaN lanza InvalidOperandError", () => {
        expect(() => calculator.calculate(5, "+", NaN)).toThrow(InvalidOperandError)
    })

    test("Infinity lanza InvalidOperandError", () => {
        expect(() => calculator.calculate(5, "+", Infinity)).toThrow(InvalidOperandError)
    })

    test("Operador no soportado lanza UnsupportedOperationError", () => {
        expect(() => calculator.calculate(1, "?", 2)).toThrow(UnsupportedOperationError)
    })
})

describe("Arquitectura orientada a eventos y suscripciones", () => {
    test("Emite calculate:success con el resultado", () => {
        const calculator = createCalculator()
        const listener = jest.fn()
        calculator.on(CalculatorEvents.SUCCESS, listener)

        calculator.calculate(2, "+", 2)

        expect(listener).toHaveBeenCalledWith({ a: 2, symbol: "+", b: 2, result: 4 })
    })

    test("Emite calculate:error cuando falla, sin dejar de lanzar la excepción", () => {
        const calculator = createCalculator()
        const listener = jest.fn()
        calculator.on(CalculatorEvents.ERROR, listener)

        expect(() => calculator.calculate(1, "/", 0)).toThrow(DivisionByZeroError)
        expect(listener).toHaveBeenCalledTimes(1)
        expect(listener.mock.calls[0][0].error).toBeInstanceOf(DivisionByZeroError)
    })

    test("Varios suscriptores independientes reciben el mismo evento", () => {
        const calculator = createCalculator()
        const subscriberA = jest.fn()
        const subscriberB = jest.fn()
        calculator.on(CalculatorEvents.SUCCESS, subscriberA)
        calculator.on(CalculatorEvents.SUCCESS, subscriberB)

        calculator.calculate(3, "*", 3)

        expect(subscriberA).toHaveBeenCalledTimes(1)
        expect(subscriberB).toHaveBeenCalledTimes(1)
    })

    test("Un suscriptor puede desuscribirse y deja de recibir eventos", () => {
        const calculator = createCalculator()
        const listener = jest.fn()
        calculator.on(CalculatorEvents.SUCCESS, listener)
        calculator.off(CalculatorEvents.SUCCESS, listener)

        calculator.calculate(1, "+", 1)

        expect(listener).not.toHaveBeenCalled()
    })
})

describe("Extensibilidad (principio abierto/cerrado)", () => {
    test("Se puede registrar una operación nueva sin modificar Calculator", () => {
        class AverageOperation extends Operation {
            get symbol() { return "avg" }
            execute(a, b) { return (a + b) / 2 }
        }

        const calculator = createCalculator()
        calculator.registerOperation(new AverageOperation())

        expect(calculator.calculate(4, "avg", 6)).toBe(5)
        expect(calculator.availableOperations).toContain("avg")
    })
})
