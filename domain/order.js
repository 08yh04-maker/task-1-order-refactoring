// Чистая бизнес-логика. Ничего не знает про HTTP, БД, почту.

class Order {
  constructor({ userId, items }) {
    if (!Array.isArray(items) || items.length === 0) {
      throw new Error("Order must contain at least one item");
    }
    this.userId = userId;
    this.items = items;
    this.total = Order.calculateTotal(items);
  }

  static calculateTotal(items) {
    const base = items.reduce((sum, i) => sum + i.price * i.qty, 0);
    return base > 10000 ? base * 0.95 : base;
  }
}

module.exports = { Order };
