const mockCredentials = {
  username: 'admin@mce.edu',
  password: 'password123',
};

const TOKEN_KEY = 'authToken';

export const login = (username, password) => {
  if (
    username === mockCredentials.username &&
    password === mockCredentials.password
  ) {
    localStorage.setItem(TOKEN_KEY, 'mock-auth-token'); // Store a mock token
    return true;
  }
  return false;
};

export const isAuthenticated = () => {
  return !!localStorage.getItem(TOKEN_KEY); // Check if token exists
};

export const logout = () => {
  localStorage.removeItem(TOKEN_KEY); // Remove token on logout
};
