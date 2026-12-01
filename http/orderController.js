// Только HTTP. Никакой БД/почты тут нет.

function createOrderController({ orderService }) {
  return async function createOrder(req, res) {
    try {
      const body = JSON.parse(req.body);
      const order = await orderService.createOrder({
        user: req.user,
        items: body.items,
      });
      res.status(201).send(JSON.stringify({ total: order.total }));
    } catch (err) {
      res.status(400).send(err.message);
    }
  };
}

module.exports = { createOrderController };
