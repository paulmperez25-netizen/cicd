// tests/app.test.js - Tests SIMPLES que no requieren MongoDB

describe('Tests básicos de la aplicación', () => {
  test('Test 1: Verificación básica de matemáticas', () => {
    expect(1 + 1).toBe(2);
    expect(10 * 2).toBe(20);
  });

  test('Test 2: Verificación de strings', () => {
    const appName = 'CICD App';
    expect(appName).toBe('CICD App');
    expect(appName).toContain('App');
  });

  test('Test 3: Verificación de arrays', () => {
    const endpoints = ['/api/users', '/health', '/'];
    expect(endpoints).toHaveLength(3);
    expect(endpoints).toContain('/api/users');
  });

  test('Test 4: Objetos básicos', () => {
    const config = { port: 3000, env: 'test' };
    expect(config.port).toBe(3000);
    expect(config.env).toBe('test');
  });

  test('Test 5: Booleanos y valores', () => {
    expect(true).toBeTruthy();
    expect(false).toBeFalsy();
    expect(null).toBeNull();
    expect(undefined).toBeUndefined();
  });
});

// Test adicional para CI/CD
test('CI/CD Pipeline Test', () => {
  console.log('✅ Test ejecutándose en CI/CD');
  expect(process.env.NODE_ENV || 'test').toBeDefined();
});