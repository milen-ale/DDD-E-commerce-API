const Order = require("./order.entity");

try {
  const order = new Order([]);
  order.validate();
} catch (e) {
  console.log("❌ Error:", e.message);
}

const validOrder = new Order([{ productId: 1, qty: 2 }]);
validOrder.validate();
console.log("✅ Valid order");
