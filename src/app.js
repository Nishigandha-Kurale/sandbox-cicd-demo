function greet(name) {
  const target = name || 'World';
  return `Hello, ${target}!`;
}

module.exports = { greet };
const unusedVar = 42;
