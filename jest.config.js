module.exports = {
  testEnvironment: 'node',
  testTimeout: 3000, // Solo 3 segundos
  verbose: true,
  forceExit: true,
  detectOpenHandles: true,
  testMatch: ['**/tests/**/*.test.js']
};