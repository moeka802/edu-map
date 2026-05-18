import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import type { Employee } from '../data/mock-data';

export const useAuthStore = defineStore('auth', () => {
  const user = ref<Employee | null>(null);

  // Load from localStorage on initialization
  const storedUser = localStorage.getItem('auth_user');
  if (storedUser) {
    try {
      user.value = JSON.parse(storedUser);
    } catch {
      localStorage.removeItem('auth_user');
    }
  }

  const isAuthenticated = computed(() => user.value !== null);
  const isAdmin = computed(() => user.value?.role === 'admin');

  // VERY simplified mock login
  const login = (userId: string) => {
    // Determine info purely based on userId input
    let role: 'admin' | 'user' = 'user';
    let name = '';
    
    if (userId === 'admin') {
      role = 'admin';
      name = 'システム 管理者';
    } else if (userId.startsWith('user') && parseInt(userId.replace('user', '')) <= 5 && parseInt(userId.replace('user', '')) >= 1) {
      role = 'user';
      name = `一般ユーザー ${userId.replace('user', '')}`;
    } else {
      return false; // invalid user
    }

    const mockEmployee: Employee = {
      id: userId === 'admin' ? '1' : `10${userId.replace('user', '')}`,
      name: name,
      email: `${userId}@example.com`,
      department: role === 'admin' ? 'システム部' : '営業部',
      role: role,
      joinDate: '2020-04-01',
    };

    user.value = mockEmployee;
    localStorage.setItem('auth_user', JSON.stringify(mockEmployee));
    return true;
  };

  const logout = () => {
    user.value = null;
    localStorage.removeItem('auth_user');
  };

  return { user, isAuthenticated, isAdmin, login, logout };
});
