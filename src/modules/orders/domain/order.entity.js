
class Order {
  constructor(items) {
    this.items = items;
    this.status = "CREATED";
  }

  validate() {
    if (!this.items || this.items.length === 0) {
      throw new Error("Order must have at least one item");
    }
  }
}

module.exports = Order;
