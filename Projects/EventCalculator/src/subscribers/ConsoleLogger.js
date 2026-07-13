/*
Suscriptor de ejemplo: imprime en consola cada cálculo realizado.
Demuestra que se pueden añadir nuevos consumidores de eventos sin tocar Calculator.
*/

class ConsoleLogger {
    subscribeTo(calculator) {
        calculator.on("calculation:succeeded", ({ symbol, a, b, result }) => {
            console.log(`${a} ${symbol} ${b} = ${result}`)
        })

        calculator.on("calculation:failed", ({ symbol, a, b, error }) => {
            console.error(`${a} ${symbol} ${b} -> Error: ${error.message}`)
        })

        return this
    }
}

module.exports = { ConsoleLogger }
