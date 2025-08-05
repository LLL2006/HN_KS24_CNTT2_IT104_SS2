function getOrderSummary(products) {
  let total = 0;

  for (const product of products) {
    let finalDiscount = product.discount;

    if (product.bulkDiscount && product.quantity >= product.bulkDiscount.minQuantity) {
      finalDiscount += product.bulkDiscount.extraDiscount;
    }

    const priceAfterDiscount = product.price * (1 - finalDiscount);

    const productTotal = priceAfterDiscount * product.quantity;

    total += productTotal;

    console.log(`${product.name}: Quantity=${product.quantity}, Price=${product.price}, Final Discount=${(finalDiscount*100).toFixed(2)}%, Subtotal=${productTotal.toFixed(2)}`);
  }

  console.log(`Total order amount: ${total.toFixed(2)}`);
}

const products = [
  { name: "A", price: 100, discount: 0.1, quantity: 2 },
  { name: "B", price: 200, discount: 0.2, quantity: 1, bulkDiscount: { minQuantity: 2, extraDiscount: 0.05 } },
  { name: "C", price: 300, discount: 0, quantity: 3, bulkDiscount: { minQuantity: 3, extraDiscount: 0.1 } }
];

getOrderSummary(products);
