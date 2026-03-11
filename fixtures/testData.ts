/**
 * Test Data & Fixtures
 * Centralized test data management
 */

export const testUsers = {
  validUser: {
    email: 'eve.holt@reqres.in',
    password: 'cityslicka',
    username: 'standard_user',
  },
  invalidUser: {
    email: 'invalid@test.com',
    password: 'wrongpassword',
    username: 'invalid_user',
  },
  lockedUser: {
    username: 'locked_out_user',
    password: 'secret_sauce',
  },
};

export const apiEndpoints = {
  baseUrl: 'https://reqres.in',
  users: '/api/users',
  login: '/api/login',
  register: '/api/register',
};

export const expectedMessages = {
  loginError: 'Epic sadface: Username and password do not match any user in this service',
  lockedError: 'Epic sadface: Sorry, this user has been locked out.',
};

export const timeouts = {
  short: 3000,
  medium: 10000,
  long: 30000,
};
