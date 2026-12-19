import { test, expect } from '../../fixtures/test.fixture';

test('GET /api/products returns a list of products', async ({ apiClient }) => {
  const response = await apiClient.get('products');
  await apiClient.expectStatus(response, 200);
  const body = await response.json();
   await console.log(body.data.items);
  expect(Array.isArray(body.data.items)).toBeTruthy();
  expect(body.data.items.length).toBeGreaterThan(0);
});

test('GET /api/products returns a specific product', async ({ apiClient }) => {
  const response = await apiClient.get('products/cmx2cm0mc0005mb347mf88pt8');
  await apiClient.expectStatus(response, 200);
  const body = await response.json();
  await console.log(body);
  await console.log(body.data.id);
  expect(body.data.id).toBe('cmx2cm0mc0005mb347mf88pt8');
});

test('POST /api/auth/login login to app', async ({ apiClient }) => {
  const response = await apiClient.post('auth/login', {
    data: {
      email: process.env.E2E_USERNAME,
      password: process.env.E2E_PASSWORD
    }
  });
  expect(response.status()).toBe(200);

  const body = await response.json();
  await console.log(body);

  // User data
  expect(body.data.user.id).toBeTruthy();
  expect(body.data.user.email).toBe('alice@qa-shop.local');
  expect(body.data.user.firstName).toBe('Alice');
  expect(body.data.user.lastName).toBe('Tester');
  expect(body.data.user.role).toBe('CUSTOMER');

  // Token 
  expect(body.data.token).toBeTruthy();
  expect(body.data.token.split('.')).toHaveLength(3);
});

test('POST /api/auth/login log with incorect password', async ({ apiClient }) => {
  const response = await apiClient.post('auth/login', {
    data: {
      email: process.env.E2E_USERNAME,
      password: 'wrong password'
    }
  });
  expect(response.status()).toBe(401);
  const body = await response.json();
  expect(body.error.code).toBe('INVALID_CREDENTIALS');
  expect(body.error.message).toBe('Email or password is incorrect.');
});