const assert = require('assert');
const { greet } = require('./app');

assert.strictEqual(greet('SRE'), 'Welcome, SRE!');
assert.strictEqual(greet(''), 'Welcome, World!');
console.log('All sample tests passed.');
