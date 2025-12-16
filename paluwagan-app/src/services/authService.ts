import { User } from '../types';
import { mockUsers } from '../mocks/users';

// Simulate network delay
const delay = (ms: number = 500) => new Promise(resolve => setTimeout(resolve, ms));

export const authService = {
  login: async (email: string, password: string): Promise<User> => {
    await delay();
    
    // Simple mock authentication
    const user = mockUsers.find(u => u.email === email);
    
    if (!user) {
      throw new Error('Invalid email or password');
    }
    
    // For demo purposes, any password works
    // Store user in localStorage
    localStorage.setItem('user', JSON.stringify(user));
    
    return user;
  },

  logout: async (): Promise<void> => {
    await delay(200);
    localStorage.removeItem('user');
  },

  getCurrentUser: (): User | null => {
    const userStr = localStorage.getItem('user');
    if (!userStr) return null;
    
    try {
      return JSON.parse(userStr);
    } catch {
      return null;
    }
  },

  isAuthenticated: (): boolean => {
    return !!localStorage.getItem('user');
  },
};
