const { addNumbers } = require('./app');

const assert = require('node:assert/strict');

assert.equal(addNumbers(10, 20), 30);
assert.equal(addNumbers(-5, -5), -10);

console.log('All Node.js tests passed.');