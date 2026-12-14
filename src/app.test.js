const assert = require('assert');
const { greet } = require('./app');

assert.strictEqual(greet('SRE'), 'Hello, SRE!');
assert.strictEqual(greet(''), 'Hello, World!');
console.log('All sample tests passed.');
