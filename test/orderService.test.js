const test = require("node:test");
const assert = require("node:assert/strict");
const { OrderService } = require("../domain/orderService");
const { InMemoryOrderRepository } = require("../adapters/inMemoryOrderRepository");
const { Notifier } = require("../ports/notifier");

class SpyNotifier extends Notifier {
  constructor() { super(); this.calls = []; }
  async notify(user, message) { this.calls.push({ user, message }); }
}

test("OrderService: сохраняет заказ и шлёт уведомление", async () => {
  const repo = new InMemoryOrderRepository();
  const notifier = new SpyNotifier();
  const service = new OrderService({ orderRepository: repo, notifier });

  const order = await service.createOrder({
    user: { id: 1, email: "a@b.c" },
    items: [{ price: 4000, qty: 3 }],
  });

  assert.equal(order.total, 11400);
  assert.equal(repo.orders.length, 1);
  assert.equal(notifier.calls.length, 1);
  assert.equal(notifier.calls[0].message, "Заказ принят");
});

test("OrderService: при ошибке домена не пишет в репозиторий", async () => {
  const repo = new InMemoryOrderRepository();
  const notifier = new SpyNotifier();
  const service = new OrderService({ orderRepository: repo, notifier });

  await assert.rejects(
    () => service.createOrder({ user: { id: 1 }, items: [] }),
    /at least one item/
  );
  assert.equal(repo.orders.length, 0);
  assert.equal(notifier.calls.length, 0);
});
