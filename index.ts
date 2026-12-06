type DeliveryMethod = "pickup" | "courier";

interface Order {
  name: string;
  price: number;
  quantity: number;
  delivery: DeliveryMethod;
  urgent: boolean;
}

interface OrderCalculation {
  subtotal: number;
  deliveryCost: number;
  urgencyCost: number;
  total: number;
}

function validateOrder(order: Order): string | null {
  if (order.name.trim() === "") {
    return "название товара не должно быть пустым";
  }

  if (!Number.isFinite(order.price) || order.price < 0) {
    return "цена должна быть неотрицательным конечным числом";
  }

  if (!Number.isInteger(order.quantity) || order.quantity <= 0) {
    return "количество должно быть целым числом больше 0";
  }

  return null;
}

function calculateOrder(order: Order): OrderCalculation {
  const subtotal = order.price * order.quantity;
  const deliveryCost = order.delivery === "courier" ? 300 : 0;
  const urgencyCost = order.urgent ? 500 : 0;
  const total = subtotal + deliveryCost + urgencyCost;

  return {
    subtotal,
    deliveryCost,
    urgencyCost,
    total,
  };
}

function printOrder(order: Order): void {
  const validationError = validateOrder(order);

  if (validationError !== null) {
    console.log(`Ошибка заказа «${order.name}»: ${validationError}`);
    return;
  }

  const { subtotal, deliveryCost, urgencyCost, total } = calculateOrder(order);

  console.log(
    `${order.name} | подытог: ${subtotal} | доставка: ${deliveryCost} | срочность: ${urgencyCost} | итого: ${total}`
  );
}

const orders: Order[] = [
  {
    name: "Набор стикеров",
    price: 250,
    quantity: 4,
    delivery: "pickup",
    urgent: false,
  },
  {
    name: "Футболка",
    price: 1200,
    quantity: 2,
    delivery: "courier",
    urgent: true,
  },
  {
    name: "Значок",
    price: 150,
    quantity: 0,
    delivery: "pickup",
    urgent: false,
  },
  {
    name: "Плакат",
    price: -100,
    quantity: 1,
    delivery: "courier",
    urgent: false,
  },
];

for (const order of orders) {
  printOrder(order);
}
