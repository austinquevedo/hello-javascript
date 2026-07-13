/**
 * Suscriptor que registra en consola cada operación de la calculadora.
 * No modifica Calculator: simplemente se suscribe a sus eventos.
 */
class ConsoleLogger {
  constructor(calculator) {
    calculator.on('operation:start', ({ operation, operands }) => {
      console.log(`[LOG] Ejecutando "${operation}" con operandos: ${operands.join(', ')}`);
    });

    calculator.on('operation:success', ({ operation, result }) => {
      console.log(`[LOG] "${operation}" completada. Resultado: ${result}`);
    });

    calculator.on('operation:error', ({ operation, error }) => {
      console.error(`[LOG] Error en "${operation}": ${error.message}`);
    });
  }
}

module.exports = ConsoleLogger;
