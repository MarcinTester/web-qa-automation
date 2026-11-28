import { test, expect } from '../../fixtures/test.fixture';

test('GET /api/products returns a list of products', async ({ apiClient }) => {
  const response = await apiClient.get('products');
  await apiClient.expectStatus(response, 200);
  const body = await response.json();
  expect(Array.isArray(body.data.items)).toBeTruthy();
  expect(body.data.items.length).toBeGreaterThan(0);
});
