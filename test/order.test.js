const test = require("node:test");
const assert = require("node:assert/strict");
const { Order } = require("../domain/order");

test("Order: пустой список позиций — ошибка", () => {
  assert.throws(() => new Order({ userId: 1, items: [] }), /at least one item/);
});

test("Order: считает сумму без скидки", () => {
  const o = new Order({ userId: 1, items: [{ price: 1000, qty: 2 }] });
  assert.equal(o.total, 2000);
});

test("Order: применяет скидку 5% при сумме > 10000", () => {
  const o = new Order({ userId: 1, items: [{ price: 4000, qty: 3 }] });
  assert.equal(o.total, 11400);
});

test("Order: ровно 10000 — без скидки", () => {
  const o = new Order({ userId: 1, items: [{ price: 5000, qty: 2 }] });
  assert.equal(o.total, 10000);
});
