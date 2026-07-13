/**
 * Suscriptor que mantiene un historial de las operaciones exitosas.
 */
class HistoryTracker {
  constructor(calculator) {
    this.history = [];

    calculator.on('operation:success', (entry) => {
      this.history.push({ ...entry, timestamp: new Date() });
    });
  }

  getHistory() {
    return this.history;
  }

  clear() {
    this.history = [];
  }
}

module.exports = HistoryTracker;
