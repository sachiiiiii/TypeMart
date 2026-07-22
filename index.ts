import products, { TProduct } from './products';
let productName : string = 'Tote bag';
let shipping: number = 0;
let taxPercent: number;
let taxTotal: number;
let total: number;
const shippingAddress: string = '575 Broadway, City, State';

const filterProducts = products.filter(product => product.name.toLowerCase() === productName.toLowerCase());
let product : TProduct;
if (filterProducts.length <= 0) {
  console.log('Product not found');
} else {
  product = filterProducts[0];
  console.log(product);
  if (product.preOrder === 'true') {
    console.log('We\'ll send you a message when your package is on the way.');
  }
  if (Number(product.price) > 25) {
    shipping = 0;
    console.log('We provide free shipping for this product.');
  } else if (Number(product.price) < 25) {
    shipping = 5;
  }
  if (shippingAddress.match('New York')) {
    taxPercent = 0.1;
  } else {
    taxPercent = 0.05;
  }

  taxTotal = Number(product.price) * taxPercent;
  total = Number(product.price) + taxTotal + shipping;
  console.log(`
  Product:  ${product.name}
  Address:  ${shippingAddress}
  Price:    $${product.price}
  Tax:      $${taxTotal.toFixed(2)}
  Shipping: $${shipping.toFixed(2)}
  Total:    $${total.toFixed(2)}
  `);
}

