// Порт (интерфейс). Реализации — в adapters/.

class OrderRepository {
  async save(order) {
    throw new Error("Not implemented: OrderRepository.save");
  }
}

module.exports = { OrderRepository };
