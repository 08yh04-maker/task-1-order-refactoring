// Порт (интерфейс). Реализации — в adapters/.

class Notifier {
  async notify(user, message) {
    throw new Error("Not implemented: Notifier.notify");
  }
}

module.exports = { Notifier };
