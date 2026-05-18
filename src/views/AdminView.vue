<script setup lang="ts">
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import { useEmployeesStore } from '../stores/employees';
import { useAuthStore } from '../stores/auth';
import EmployeeModal from '../components/EmployeeModal.vue';
import type { Employee } from '../data/mock-data';

const router = useRouter();
const employeesStore = useEmployeesStore();
const authStore = useAuthStore();

// Protection: if not admin somehow get here, redirect
if (!authStore.isAdmin) {
  router.push('/');
}

const showModal = ref(false);
const editingEmployee = ref<Employee | null>(null);

const stats = computed(() => {
  const emps = employeesStore.employees;
  return {
    total: emps.length,
    admins: emps.filter(e => e.role === 'admin').length,
    users: emps.filter(e => e.role === 'user').length,
  };
});

const openNewModal = () => {
  editingEmployee.value = null;
  showModal.value = true;
};

const openEditModal = (emp: Employee) => {
  editingEmployee.value = { ...emp };
  showModal.value = true;
};

const handleDelete = (id: string, name: string) => {
  if (confirm(`${name}さんを削除してもよろしいですか？`)) {
    employeesStore.deleteEmployee(id);
  }
};

const handleSave = (employee: Employee | Omit<Employee, 'id'>) => {
  if ('id' in employee) {
    employeesStore.updateEmployee(employee.id, employee);
  } else {
    employeesStore.addEmployee(employee);
  }
};

const logout = () => {
  authStore.logout();
  router.push('/login');
};
</script>

<template>
  <div class="min-vh-100 bg-light">
    <!-- Navbar -->
    <nav class="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm">
      <div class="container-fluid">
        <span class="navbar-brand mb-0 h1 fw-bold">EduMap Admin</span>
        <div class="d-flex align-items-center">
          <router-link to="/" class="btn btn-sm btn-outline-light me-3">マップへ戻る</router-link>
          <span class="text-white me-3">管理者: {{ authStore.user?.name }}</span>
          <button @click="logout" class="btn btn-sm btn-light text-primary">ログアウト</button>
        </div>
      </div>
    </nav>

    <!-- Content -->
    <div class="container py-5">
      <div class="row mb-4">
        <div class="col-12">
          <h3 class="fw-bold mb-4">ダッシュボード</h3>
        </div>
        
        <!-- Stats Cards -->
        <div class="col-md-4 mb-3">
          <div class="card shadow-sm border-0 bg-white">
            <div class="card-body">
              <h6 class="text-muted text-uppercase fw-bold mb-2">総社員数</h6>
              <h2 class="mb-0 text-primary">{{ stats.total }} <small class="text-muted fs-6">名</small></h2>
            </div>
          </div>
        </div>
        <div class="col-md-4 mb-3">
          <div class="card shadow-sm border-0 bg-white">
            <div class="card-body">
              <h6 class="text-muted text-uppercase fw-bold mb-2">管理者</h6>
              <h2 class="mb-0 text-success">{{ stats.admins }} <small class="text-muted fs-6">名</small></h2>
            </div>
          </div>
        </div>
        <div class="col-md-4 mb-3">
          <div class="card shadow-sm border-0 bg-white">
            <div class="card-body">
              <h6 class="text-muted text-uppercase fw-bold mb-2">一般ユーザー</h6>
              <h2 class="mb-0 text-info">{{ stats.users }} <small class="text-muted fs-6">名</small></h2>
            </div>
          </div>
        </div>
      </div>

      <!-- Employee Table -->
      <div class="card shadow-sm border-0 mt-4">
        <div class="card-header bg-white border-bottom py-3 d-flex justify-content-between align-items-center">
          <h5 class="mb-0 fw-bold">社員一覧</h5>
          <button class="btn btn-primary btn-sm" @click="openNewModal">
             ＋ 新規登録
          </button>
        </div>
        <div class="card-body p-0">
          <div class="table-responsive">
            <table class="table table-hover align-middle mb-0">
              <thead class="table-light">
                <tr>
                  <th class="ps-4">氏名</th>
                  <th>メールアドレス</th>
                  <th>部署</th>
                  <th>権限</th>
                  <th>入社日</th>
                  <th class="text-end pe-4">アクション</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="emp in employeesStore.employees" :key="emp.id">
                  <td class="ps-4 fw-bold">{{ emp.name }}</td>
                  <td>{{ emp.email }}</td>
                  <td>{{ emp.department }}</td>
                  <td>
                    <span 
                      class="badge" 
                      :class="emp.role === 'admin' ? 'bg-success' : 'bg-secondary'"
                    >
                      {{ emp.role === 'admin' ? '管理者' : '一般' }}
                    </span>
                  </td>
                  <td>{{ emp.joinDate }}</td>
                  <td class="text-end pe-4">
                    <button class="btn btn-sm btn-outline-primary me-2" @click="openEditModal(emp)">編集</button>
                    <button 
                      class="btn btn-sm btn-outline-danger" 
                      @click="handleDelete(emp.id, emp.name)"
                      :disabled="emp.id === authStore.user?.id"
                    >削除</button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal -->
    <EmployeeModal 
      :show="showModal" 
      :editEmployee="editingEmployee" 
      @close="showModal = false" 
      @save="handleSave"
    />
  </div>
</template>

<style scoped>
</style>
