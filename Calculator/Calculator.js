const { EventEmitter } = require('events')
const { InvalidOperandError } = require('./errors/InvalidOperandError')

const EVENTS = Object.freeze({
    CALCULATION_REQUESTED: 'calculation:requested',
    CALCULATION_SUCCEEDED: 'calculation:succeeded',
    CALCULATION_FAILED: 'calculation:failed',
})

function assertIsNumber(value) {
    if (typeof value !== 'number' || Number.isNaN(value) || !Number.isFinite(value)) {
        throw new InvalidOperandError(value)
    }
}

class Calculator extends EventEmitter {
    #registry

    constructor(registry) {
        super()
        this.#registry = registry
    }

    static get EVENTS() {
        return EVENTS
    }

    calculate(symbol, a, b) {
        this.emit(EVENTS.CALCULATION_REQUESTED, { symbol, a, b })

        try {
            assertIsNumber(a)
            assertIsNumber(b)

            const operation = this.#registry.resolve(symbol)
            const result = operation.execute(a, b)

            this.emit(EVENTS.CALCULATION_SUCCEEDED, { symbol, a, b, result })
            return result
        } catch (error) {
            this.emit(EVENTS.CALCULATION_FAILED, { symbol, a, b, error })
            throw error
        }
    }
}

module.exports = { Calculator }
