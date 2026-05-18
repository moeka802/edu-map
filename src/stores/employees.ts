import { defineStore } from 'pinia';
import { ref } from 'vue';
import { mockEmployees } from '../data/mock-data';
import type { Employee } from '../data/mock-data';

export const useEmployeesStore = defineStore('employees', () => {
  const employees = ref<Employee[]>([]);

  const loadData = () => {
    const stored = localStorage.getItem('employees_data');
    if (stored) {
      employees.value = JSON.parse(stored);
    } else {
      employees.value = [...mockEmployees];
      localStorage.setItem('employees_data', JSON.stringify(employees.value));
    }
  };

  const addEmployee = (emp: Omit<Employee, 'id'>) => {
    const newEmp: Employee = {
      ...emp,
      id: `e${Date.now()}`
    };
    employees.value.push(newEmp);
    localStorage.setItem('employees_data', JSON.stringify(employees.value));
  };

  const updateEmployee = (id: string, updated: Partial<Employee>) => {
    const idx = employees.value.findIndex(e => e.id === id);
    if (idx !== -1) {
      employees.value[idx] = { ...employees.value[idx], ...updated };
      localStorage.setItem('employees_data', JSON.stringify(employees.value));
    }
  };

  const deleteEmployee = (id: string) => {
    employees.value = employees.value.filter(e => e.id !== id);
    localStorage.setItem('employees_data', JSON.stringify(employees.value));
  };

  loadData();

  return { employees, addEmployee, updateEmployee, deleteEmployee };
});
