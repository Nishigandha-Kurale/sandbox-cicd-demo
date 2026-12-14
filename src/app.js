function greet(name) {
  const target = name || 'World';
  return `Welcome, ${target}!`;
}

module.exports = { greet };
