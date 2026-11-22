export const orders = JSON.parse(localStorage.getItem('orders')) || [];

export function addOrder(order) {
  orders.unshift(order);
  saveToStorage();
}

export function getOrder(orderId) {
  let matchinOrder;

  orders.forEach((order) => {
    if (orderId === order.id) {
      matchinOrder = orders
    }
  });

  return matchinOrder;
}

function saveToStorage() {
  localStorage.setItem('orders', JSON.stringify(orders));
}