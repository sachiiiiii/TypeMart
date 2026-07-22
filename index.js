"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const products_1 = __importDefault(require("./products"));
let productName = 'Tote bag';
let shipping = 0;
let taxPercent;
let taxTotal;
let total;
const shippingAddress = '575 Broadway, City, State';
const filterProducts = products_1.default.filter(product => product.name.toLowerCase() === productName.toLowerCase());
let product;
if (filterProducts.length <= 0) {
    console.log('Product not found');
}
else {
    product = filterProducts[0];
    console.log(product);
    if (product.preOrder === 'true') {
        console.log('We\'ll send you a message when your package is on the way.');
    }
    if (Number(product.price) > 25) {
        shipping = 0;
        console.log('We provide free shipping for this product.');
    }
    else if (Number(product.price) < 25) {
        shipping = 5;
    }
    if (shippingAddress.match('New York')) {
        taxPercent = 0.1;
    }
    else {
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
