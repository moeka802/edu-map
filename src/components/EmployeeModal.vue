<script setup lang="ts">
import { ref, watch } from 'vue';
import type { Employee } from '../data/mock-data';

const props = defineProps<{
  show: boolean;
  editEmployee: Employee | null;
}>();

const emit = defineEmits<{
  (e: 'close'): void;
  (e: 'save', employee: Omit<Employee, 'id'> | Employee): void;
}>();

const formData = ref({
  name: '',
  email: '',
  department: '',
  role: 'user' as 'admin' | 'user',
  joinDate: '',
});

watch(() => props.show, (newVal) => {
  if (newVal) {
    if (props.editEmployee) {
      formData.value = { ...props.editEmployee };
    } else {
      formData.value = {
        name: '',
        email: '',
        department: '',
        role: 'user',
        joinDate: new Date().toISOString().split('T')[0],
      };
    }
  }
});

const handleSubmit = () => {
  if (props.editEmployee) {
    emit('save', { ...formData.value, id: props.editEmployee.id });
  } else {
    emit('save', { ...formData.value });
  }
  emit('close');
};
</script>

<template>
  <div v-if="show" class="modal-backdrop fade show"></div>
  <div 
    class="modal fade show d-block" 
    tabindex="-1" 
    v-if="show"
    @click.self="emit('close')"
  >
    <div class="modal-dialog">
      <div class="modal-content">
        <div class="modal-header bg-primary text-white">
          <h5 class="modal-title">{{ editEmployee ? '社員情報の編集' : '新規社員登録' }}</h5>
          <button type="button" class="btn-close btn-close-white" @click="emit('close')" aria-label="Close"></button>
        </div>
        <form @submit.prevent="handleSubmit">
          <div class="modal-body">
            <div class="mb-3">
              <label class="form-label text-dark">氏名</label>
              <input type="text" class="form-control" v-model="formData.name" required>
            </div>
            <div class="mb-3">
              <label class="form-label text-dark">メールアドレス</label>
              <input type="email" class="form-control" v-model="formData.email" required>
            </div>
            <div class="mb-3">
              <label class="form-label text-dark">部署</label>
              <input type="text" class="form-control" v-model="formData.department" required>
            </div>
            <div class="mb-3">
              <label class="form-label text-dark">権限</label>
              <select class="form-select" v-model="formData.role">
                <option value="user">一般ユーザー</option>
                <option value="admin">管理者</option>
              </select>
            </div>
            <div class="mb-3">
              <label class="form-label text-dark">入社日</label>
              <input type="date" class="form-control" v-model="formData.joinDate" required>
            </div>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" @click="emit('close')">キャンセル</button>
            <button type="submit" class="btn btn-primary">保存</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<style scoped>
.modal {
  background-color: rgba(0, 0, 0, 0.5);
}
</style>
