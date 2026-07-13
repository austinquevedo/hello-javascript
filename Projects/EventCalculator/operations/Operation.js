/**
 * Clase base abstracta para cualquier operación matemática.
 * Define el contrato que deben cumplir todas las operaciones (ISP + LSP):
 * cualquier subclase puede sustituir a esta clase sin romper el comportamiento
 * esperado por quien la consuma (la Calculator).
 */
class Operation {
  constructor(symbol) {
    if (new.target === Operation) {
      throw new TypeError('Operation es una clase abstracta y no puede instanciarse directamente');
    }
    this.symbol = symbol;
  }

  // eslint-disable-next-line class-methods-use-this
  execute(_a, _b) {
    throw new Error(`El método execute() debe ser implementado por ${this.constructor.name}`);
  }
}

module.exports = Operation;
