export const cart = [];

export function addToCart(productId) {
  let matchingMatch;

  cart.forEach((cartItem) => {
    if (productId === cartItem.productId) {
      matchingMatch = cartItem;
    }
  });

  const quantitySelector = document.querySelector(`.js-quantity-selector${productId}`);

  const quantity = Number(quantitySelector.value);

  if (matchingMatch) {
    matchingMatch.quantity += quantity;
  } else {
    cart.push({
      productId,
      quantity
    });
  }
}