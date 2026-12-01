const { OrderRepository } = require("../ports/orderRepository");

class InMemoryOrderRepository extends OrderRepository {
  constructor() {
    super();
    this.orders = [];
  }

  async save(order) {
    this.orders.push(order);
    return order;
  }
}

module.exports = { InMemoryOrderRepository };
