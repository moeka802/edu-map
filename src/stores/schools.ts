import { defineStore } from 'pinia';
import { ref } from 'vue';
import { mockSchools, mockSalesRecords } from '../data/mock-data';
import type { School, SalesRecord } from '../data/mock-data';

export const useSchoolsStore = defineStore('schools', () => {
  const schools = ref<School[]>([]);
  const salesRecords = ref<SalesRecord[]>([]);

  // Initialize data
  const loadData = () => {
    const storedSchools = localStorage.getItem('schools_data');
    if (storedSchools) {
      schools.value = JSON.parse(storedSchools);
    } else {
      schools.value = [...mockSchools];
      localStorage.setItem('schools_data', JSON.stringify(schools.value));
    }

    const storedRecords = localStorage.getItem('sales_records_data');
    if (storedRecords) {
      salesRecords.value = JSON.parse(storedRecords);
    } else {
      salesRecords.value = [...mockSalesRecords];
      localStorage.setItem('sales_records_data', JSON.stringify(salesRecords.value));
    }
  };

  const getSchoolById = (id: string) => {
    return schools.value.find(s => s.id === id);
  };

  const getRecordsForSchool = (schoolId: string) => {
    return salesRecords.value.filter(r => r.schoolId === schoolId).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  };

  const addSalesRecord = (record: Omit<SalesRecord, 'id'>) => {
    const newRecord: SalesRecord = {
      ...record,
      id: `r${Date.now()}`
    };
    salesRecords.value.push(newRecord);
    localStorage.setItem('sales_records_data', JSON.stringify(salesRecords.value));
  };

  // Load right away
  loadData();

  return { schools, salesRecords, loadData, getSchoolById, getRecordsForSchool, addSalesRecord };
});
