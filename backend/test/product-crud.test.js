const test = require('node:test');
const assert = require('node:assert/strict');

const productService = require('../services/product.service.js');
const productController = require('../controllers/product.controller.js');

test('product service exposes updateProduct', () => {
  assert.equal(typeof productService.updateProduct, 'function');
});

test('product controller exposes deleteProduct', () => {
  assert.equal(typeof productController.deleteProduct, 'function');
});
