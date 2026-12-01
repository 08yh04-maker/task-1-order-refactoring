const { Order } = require("./order");

class OrderService {
  constructor({ orderRepository, notifier }) {
    this.orderRepository = orderRepository;
    this.notifier = notifier;
  }

  async createOrder({ user, items }) {
    const order = new Order({ userId: user.id, items });
    await this.orderRepository.save(order);
    await this.notifier.notify(user, "Заказ принят");
    return order;
  }
}

module.exports = { OrderService };
