const { OrderService } = require("./domain/orderService");
const { InMemoryOrderRepository } = require("./adapters/inMemoryOrderRepository");
const { ConsoleNotifier } = require("./adapters/consoleNotifier");
const { createOrderController } = require("./http/orderController");

const orderRepository = new InMemoryOrderRepository();
const notifier = new ConsoleNotifier();
const orderService = new OrderService({ orderRepository, notifier });
const createOrder = createOrderController({ orderService });

const fakeReq = {
  body: JSON.stringify({
    items: [
      { price: 4000, qty: 2 },
      { price: 3000, qty: 1 },
    ],
  }),
  user: { id: 1, email: "student@example.com" },
};

const fakeRes = {
  status(code) { this.code = code; return this; },
  send(payload) { console.log(`HTTP ${this.code}:`, payload); },
};

createOrder(fakeReq, fakeRes);
