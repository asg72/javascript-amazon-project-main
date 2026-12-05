import { getProduct, loadProductsFetch } from "../data/products.js";
import { orders, getOrder } from "../data/orders.js";
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';


async function renderTrackingPage() {

  await loadProductsFetch();

  const url = new URL(window.location.href);
  const orderId = url.searchParams.get('orderId');
  const productId = url.searchParams.get('productId');

  const order = orders.find(order => order.id === orderId);
  // console.log(order);
  const product = getProduct(productId);
  // console.log(product);

  let matchinProduct;
  order.products.forEach((details) => {
    if (details.productId === product.id) {
      matchinProduct = details;
    }
  });

  const currentTime = dayjs();
  const orderTime = dayjs(order.orderTime);
  const deliveryTime = dayjs(matchinProduct.estimatedDeliveryTime);
  const progress = ((currentTime - orderTime) / (deliveryTime - orderTime)) * 100;
  console.log(progress);


  const packageHTML = `
        <a class="back-to-orders-link link-primary" href="orders.html">
          View all orders
        </a>

        <div class="delivery-date">
          Arriving on ${dayjs(matchinProduct.estimatedDeliveryTime).format('dddd, MMMM D')}
        </div>

        <div class="product-info">
          ${product.name}
        </div>

        <div class="product-info">
          Quantity: ${matchinProduct.quantity}
        </div>

        <img class="product-image" src="${product.image}">

        <div class="progress-labels-container">
          <div class="progress-label ${progress < 50 ? 'current-status' : ''
    }">
            Preparing
          </div>
          <div class="progress-label ${(progress >= 50 && progress <= 90) ? 'current-status' : ''
    }">
            Shipped
          </div>
          <div class="progress-label ${progress === 100 ? 'current-status' : ''
    }">
            Delivered
          </div>
        </div>

        <div class="progress-bar-container">
          <div class="progress-bar" style="width: ${progress}%;"></div>
        </div>
      </div>
  `;

  document.querySelector('.js-order-tracking').innerHTML = packageHTML;
}

renderTrackingPage();
