type Product = {
  readonly id: string;
  name: string;
  price: number;
};

type OrderItem = {
  product: Product;
  quantity: number;
};

type Order = {
  orderId: string;
  customerName: string;
  items: OrderItem[];
  note?: string;
};

let shirt: Product = { id: "P001", name: "Áo sơ mi", price: 250000 };
let pants: Product = { id: "P002", name: "Quần tây", price: 400000 };
let order: Order = {
  orderId: "#ORD001",
  customerName: "Nguyễn Văn A",
  items: [
    { product: shirt, quantity: 2 },
    { product: pants, quantity: 1 }
  ],
  note: "Giao sau 18h"
};

function calculateOrderTotal(order: Order): number {
  let total = 0;
  for (let item of order.items) {
    total += item.product.price * item.quantity;
  }
  return total;
}
function printOrder(order: Order): void {
  console.log(`Đơn hàng: ${order.orderId}`);
  console.log(`Khách hàng: ${order.customerName}`);
  console.log(`Sản phẩm:`);
  for (let item of order.items) {
    let { name, price } = item.product;
    let lineTotal = price * item.quantity;
    console.log(
      `- ${name} × ${item.quantity} → ${lineTotal.toLocaleString()} VND`
    );
  }
  let total = calculateOrderTotal(order);
  console.log(`Tổng cộng: ${total.toLocaleString()} VND`);
  if (order.note) {
    console.log(`Ghi chú: ${order.note}`);
  }
}

printOrder(order);
