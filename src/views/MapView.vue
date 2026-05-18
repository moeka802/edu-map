<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../stores/auth';
import SchoolMap from '../components/SchoolMap.vue';
import SchoolSidePanel from '../components/SchoolSidePanel.vue';

const router = useRouter();
const authStore = useAuthStore();

const selectedSchoolId = ref<string | null>(null);
const isPanelOpen = ref(false);

const handleSchoolSelect = (id: string) => {
  selectedSchoolId.value = id;
  isPanelOpen.value = true;
};

const handleLogout = () => {
  authStore.logout();
  router.push('/login');
};
</script>

<template>
  <div class="vw-100 vh-100 d-flex flex-column overflow-hidden">
    <!-- Header -->
    <nav class="navbar navbar-expand-lg navbar-dark bg-dark">
      <div class="container-fluid">
        <a class="navbar-brand fw-bold" href="#">EduMap</a>
        <div class="d-flex align-items-center">
          <span class="text-light me-3">
            ログイン中: {{ authStore.user?.name || 'Unknown' }}
          </span>
          <router-link v-if="authStore.isAdmin" to="/admin" class="btn btn-outline-light btn-sm me-2">
            管理画面
          </router-link>
          <button @click="handleLogout" class="btn btn-outline-danger btn-sm">ログアウト</button>
        </div>
      </div>
    </nav>

    <!-- Map & Sidebar Container -->
    <div class="flex-grow-1 position-relative overflow-hidden w-100 h-100">
      <SchoolMap @select-school="handleSchoolSelect" />
      <SchoolSidePanel 
        :schoolId="selectedSchoolId" 
        :isOpen="isPanelOpen" 
        @close="isPanelOpen = false" 
      />
    </div>
  </div>
</template>

<style scoped>
</style>
