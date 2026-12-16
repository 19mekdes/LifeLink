import api from './api.js';

export const authApi = {
  /**
   * Register a new user
   * @param {object} userData 
   * @returns {Promise} 
   */
  register: async (userData) => {
    return api.post('/auth/register', userData);
  },

  /**
   * Login user
   * @param {string} email 
   * @param {string} password 
   * @returns {Promise} 
   */
  login: async (email, password) => {
    return api.post('/auth/login', { email, password });
  },

  /**
   * Get current user profile
   * @returns {Promise} 
   */
  getMe: async () => {
    return api.get('/auth/me');
  },

  /**
   * Logout user
   * @returns {Promise} 
   */
  logout: async () => {
    return api.post('/auth/logout');
  },

  /**
   * Check if user is authenticated
   * @returns {boolean}
   */
  isAuthenticated: () => {
    return api.isAuthenticated();
  },

  /**
   * Get current user from localStorage
   * @returns {object|null}
   */
  getCurrentUser: () => {
    return api.getUser();
  },

  /**
   * Save authentication data
   * @param {string} token 
   * @param {object} user 
   */
  saveAuth: (token, user) => {
    api.saveAuth(token, user);
  },

  clearAuth: () => {
    api.clearAuth();
  },

  /**
   * Get dashboard URL for user role
   * @param {string} role - User role
   * @returns {string} Dashboard URL
   */
  getDashboardUrl: (role) => {
    return api.getDashboardUrl(role);
  },

  logoutAndRedirect: () => {
    api.logout();
  }
};

export default authApi;
