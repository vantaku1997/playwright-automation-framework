import { test, expect } from '@playwright/test';

/**
 * API Tests — Users Endpoint
 * Tests REST API using Playwright's built-in request context
 * Base URL: https://reqres.in (free public API for testing)
 */

test.describe('Users API Tests', () => {

  test('GET /api/users - should return list of users with status 200', async ({ request }) => {
    const response = await request.get('https://reqres.in/api/users?page=1');

    // Assert status code
    expect(response.status()).toBe(200);

    // Assert response body
    const body = await response.json();
    expect(body.data).toBeTruthy();
    expect(body.data.length).toBeGreaterThan(0);
    expect(body.page).toBe(1);

    console.log(`✅ GET /users returned ${body.data.length} users`);
  });

  test('GET /api/users/:id - should return single user', async ({ request }) => {
    const userId = 2;
    const response = await request.get(`https://reqres.in/api/users/${userId}`);

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.data.id).toBe(userId);
    expect(body.data.email).toBeTruthy();
    expect(body.data.first_name).toBeTruthy();

    console.log(`✅ GET /users/${userId} returned user: ${body.data.first_name} ${body.data.last_name}`);
  });

  test('GET /api/users/:id - should return 404 for non-existent user', async ({ request }) => {
    const response = await request.get('https://reqres.in/api/users/999');

    expect(response.status()).toBe(404);
    console.log('✅ GET /users/999 correctly returned 404');
  });

  test('POST /api/users - should create a new user', async ({ request }) => {
    const newUser = {
      name: 'Pavan Kumar',
      job: 'Senior QA Automation Engineer',
    };

    const response = await request.post('https://reqres.in/api/users', {
      data: newUser,
    });

    expect(response.status()).toBe(201);

    const body = await response.json();
    expect(body.name).toBe(newUser.name);
    expect(body.job).toBe(newUser.job);
    expect(body.id).toBeTruthy();
    expect(body.createdAt).toBeTruthy();

    console.log(`✅ POST /users created user with ID: ${body.id}`);
  });

  test('PUT /api/users/:id - should update user details', async ({ request }) => {
    const updatedUser = {
      name: 'Pavan Kumar Vantaku',
      job: 'Lead QA Automation Engineer',
    };

    const response = await request.put('https://reqres.in/api/users/2', {
      data: updatedUser,
    });

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.name).toBe(updatedUser.name);
    expect(body.job).toBe(updatedUser.job);
    expect(body.updatedAt).toBeTruthy();

    console.log(`✅ PUT /users/2 updated successfully at: ${body.updatedAt}`);
  });

  test('DELETE /api/users/:id - should delete a user', async ({ request }) => {
    const response = await request.delete('https://reqres.in/api/users/2');

    expect(response.status()).toBe(204);
    console.log('✅ DELETE /users/2 returned 204 No Content');
  });

  test('POST /api/login - should login with valid credentials', async ({ request }) => {
    const credentials = {
      email: 'eve.holt@reqres.in',
      password: 'cityslicka',
    };

    const response = await request.post('https://reqres.in/api/login', {
      data: credentials,
    });

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.token).toBeTruthy();

    console.log(`✅ POST /login returned token: ${body.token}`);
  });

  test('POST /api/login - should fail with invalid credentials', async ({ request }) => {
    const credentials = {
      email: 'invalid@test.com',
      password: 'wrongpassword',
    };

    const response = await request.post('https://reqres.in/api/login', {
      data: credentials,
    });

    expect(response.status()).toBe(400);

    const body = await response.json();
    expect(body.error).toBeTruthy();

    console.log(`✅ POST /login correctly rejected invalid credentials: ${body.error}`);
  });
});
