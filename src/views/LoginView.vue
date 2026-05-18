<script setup lang="ts">
import { ref } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "../stores/auth";

const router = useRouter();
const authStore = useAuthStore();

const userId = ref("");
const password = ref("");
const errorMessage = ref("");

const handleLogin = () => {
  errorMessage.value = "";

  if (!userId.value || !password.value) {
    errorMessage.value = "ユーザーIDとパスワードを入力してください";
    return;
  }

  // mock logic: accept admin/admin123 or user1-5/user123
  const isPassValid = (id: string, pass: string) => {
    if (id === "admin" && pass === "admin123") return true;
    if (id.startsWith("user") && pass === "user123") {
      const num = parseInt(id.replace("user", ""));
      if (num >= 1 && num <= 5) return true;
    }
    return false;
  };

  if (isPassValid(userId.value, password.value)) {
    const success = authStore.login(userId.value);
    if (success) {
      router.push("/");
    } else {
      errorMessage.value = "ログインに失敗しました";
    }
  } else {
    errorMessage.value = "ログインIDまたはパスワードが正しくありません";
  }
};
</script>

<template>
  <div class="container-fluid vh-100 d-flex justify-content-center align-items-center bg-light">
    <div class="card shadow-sm" style="width: 100%; max-width: 400px">
      <div class="card-body p-5">
        <h3 class="card-title text-center mb-4 text-primary fw-bold">EduMap</h3>
        <p class="text-center text-muted mb-4">営業担当向けマップシステム</p>

        <form @submit.prevent="handleLogin">
          <div class="mb-3">
            <label for="userId" class="form-label">ユーザーID</label>
            <input
              type="text"
              class="form-control form-control-lg"
              id="userId"
              v-model="userId"
              placeholder="admin または user1"
              autofocus
            />
          </div>
          <div class="mb-4">
            <label for="password" class="form-label">パスワード</label>
            <input
              type="password"
              class="form-control form-control-lg"
              id="password"
              v-model="password"
              placeholder="admin123 / user123"
            />
          </div>

          <div v-if="errorMessage" class="alert alert-danger py-2" role="alert">
            {{ errorMessage }}
          </div>

          <button type="submit" class="btn btn-primary btn-lg w-100">ログイン</button>
        </form>

        <div class="mt-4 text-center">
          <small class="text-muted">
            <p class="mb-1">テスト用アカウント:</p>
            管理者: admin / admin123<br />
            一般: user1〜user5 / user123
          </small>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.bg-light {
  background-color: #f8f9fa !important;
}
form input {
  font-size: 0.9rem;
  padding: 0.25rem 0.5rem;
}
</style>
