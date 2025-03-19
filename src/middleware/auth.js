import { authService } from '../services/api';

export const authMiddleware = {
  requireAuth: async (to, from, next) => {
    const token = localStorage.getItem('token');
    
    if (!token) {
      return next('/auth');
    }

    try {
      await authService.verifyToken();
      return next();
    } catch (error) {
      localStorage.removeItem('token');
      return next('/auth');
    }
  },

  redirectIfAuth: async (to, from, next) => {
    const token = localStorage.getItem('token');
    
    if (token) {
      try {
        await authService.verifyToken();
        return next('/home');
      } catch (error) {
        localStorage.removeItem('token');
      }
    }
    
    return next();
  }
}; 