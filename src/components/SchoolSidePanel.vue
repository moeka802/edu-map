<script setup lang="ts">
import { ref, computed } from 'vue';
import { useSchoolsStore } from '../stores/schools';
import { useAuthStore } from '../stores/auth';

const props = defineProps<{
  schoolId: string | null;
  isOpen: boolean;
}>();

const emit = defineEmits<{
  (e: 'close'): void;
}>();

const schoolsStore = useSchoolsStore();
const authStore = useAuthStore();

const activeTab = ref<'info' | 'history'>('info');

const school = computed(() => {
  if (!props.schoolId) return null;
  return schoolsStore.getSchoolById(props.schoolId) || null;
});

const records = computed(() => {
  if (!props.schoolId) return [];
  return schoolsStore.getRecordsForSchool(props.schoolId);
});

// Form for new record
const newRecordContent = ref('');
const newRecordStatus = ref<'提案中' | '採用' | '失注'>('提案中');

const addRecord = () => {
  if (!props.schoolId || !newRecordContent.value) return;

  schoolsStore.addSalesRecord({
    schoolId: props.schoolId,
    date: new Date().toISOString().split('T')[0],
    employeeName: authStore.user?.name || '不明',
    content: newRecordContent.value,
    status: newRecordStatus.value
  });

  newRecordContent.value = '';
  newRecordStatus.value = '提案中';
};
</script>

<template>
  <div 
    class="sidebar bg-white shadow" 
    :class="{ 'sidebar-open': isOpen }"
  >
    <div v-if="school" class="h-100 d-flex flex-column">
      <!-- Header -->
      <div class="p-3 border-bottom d-flex justify-content-between align-items-center bg-primary text-white">
        <h5 class="mb-0 text-truncate" :title="school.name">{{ school.name }}</h5>
        <button type="button" class="btn-close btn-close-white" @click="emit('close')" aria-label="Close"></button>
      </div>

      <!-- Tabs Navigation -->
      <ul class="nav nav-tabs px-3 pt-2">
        <li class="nav-item">
          <button 
            class="nav-link" 
            :class="{ active: activeTab === 'info' }"
            @click="activeTab = 'info'"
          >基本情報</button>
        </li>
        <li class="nav-item">
          <button 
            class="nav-link" 
            :class="{ active: activeTab === 'history' }"
            @click="activeTab = 'history'"
          >営業履歴</button>
        </li>
      </ul>

      <!-- Tab Content -->
      <div class="p-3 flex-grow-1 overflow-auto">
        
        <!-- Info Tab -->
        <div v-if="activeTab === 'info'">
          <table class="table table-bordered mb-0">
            <tbody>
              <tr>
                <th class="bg-light w-25">住所</th>
                <td>{{ school.address }}</td>
              </tr>
              <tr>
                <th class="bg-light">創立</th>
                <td>{{ school.founded }} 年</td>
              </tr>
              <tr>
                <th class="bg-light">生徒数</th>
                <td>{{ school.studentCount.toLocaleString() }} 人</td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- History Tab -->
        <div v-if="activeTab === 'history'" class="d-flex flex-column h-100">
          <!-- Add record form -->
          <div class="card mb-3 shadow-sm border-0 bg-light">
            <div class="card-body py-2 px-3">
              <h6 class="card-title fw-bold">記録を追加</h6>
              <form @submit.prevent="addRecord">
                <div class="mb-2">
                  <select v-model="newRecordStatus" class="form-select form-select-sm">
                    <option value="提案中">提案中</option>
                    <option value="採用">採用</option>
                    <option value="失注">失注</option>
                  </select>
                </div>
                <div class="mb-2">
                  <textarea 
                    v-model="newRecordContent" 
                    class="form-control form-control-sm" 
                    rows="2" 
                    placeholder="営業内容を入力"
                    required
                  ></textarea>
                </div>
                <div class="text-end">
                  <button type="submit" class="btn btn-sm btn-primary">追加</button>
                </div>
              </form>
            </div>
          </div>

          <!-- Timeline -->
          <h6 class="fw-bold border-bottom pb-2">履歴一覧</h6>
          <div v-if="records.length === 0" class="text-muted text-center pt-3">
            <small>営業履歴はありません</small>
          </div>
          <div v-else class="timeline pt-2">
            <div v-for="record in records" :key="record.id" class="card mb-2 border-0 shadow-sm">
              <div class="card-body p-2">
                <div class="d-flex justify-content-between align-items-center mb-1">
                  <small class="text-muted">{{ record.date }}</small>
                  <span 
                    class="badge"
                    :class="{
                      'bg-info text-dark': record.status === '提案中',
                      'bg-success': record.status === '採用',
                      'bg-secondary': record.status === '失注'
                    }"
                  >{{ record.status }}</span>
                </div>
                <p class="mb-1 fw-bold small text-primary">{{ record.employeeName }}</p>
                <p class="mb-0 small" style="white-space: pre-wrap;">{{ record.content }}</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  </div>
</template>

<style scoped>
.sidebar {
  position: absolute;
  top: 0;
  right: -400px;
  width: 400px;
  height: 100%;
  transition: right 0.3s ease-in-out;
  z-index: 1000;
  max-width: 100vw;
}

.sidebar-open {
  right: 0;
}
</style>
